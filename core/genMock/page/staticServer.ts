import type { ServerResponse } from 'node:http'
import fs from 'node:fs'
import path from 'node:path'

/** 静态资源目录始终指向包内 static，避免使用者项目 cwd 下找不到资源 */
const STATIC_DIR = [
  path.resolve(__dirname, '../static'), // dist/index.js -> <包根目录>/static
  path.resolve(__dirname, '../../../static'), // core/genMock/page/staticServer.ts -> <包根目录>/static
].find(dir => fs.existsSync(dir)) || path.join(process.cwd(), 'static')

/** 静态资源托管, 直接返回文件内容 */
export async function staticServer(reqUrl: string, res: ServerResponse) {
  try {
    const relative = decodeURIComponent(reqUrl.split('?')[0]).replace(/^\/static\/?/, '')
    const fileUrl = path.resolve(STATIC_DIR, relative)
    if (fileUrl !== STATIC_DIR && !fileUrl.startsWith(STATIC_DIR + path.sep)) {
      res.statusCode = 403
      res.end('forbidden')
      return
    }
    // 读取资源的信息, fs.Stats对象
    const stat = await fs.promises.stat(fileUrl)

    if (stat.isFile()) {
      // 请求文件
      await sendFile(res, fileUrl)
    }
    else {
      // 请求文件夹
      await sendDirectory(res, fileUrl)
    }
  }
  catch (error) {
    // 访问的资源不存在
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      res.statusCode = 404
      res.end('file/directory does not exist')
    }
    else {
      res.statusCode = 500
      res.end('something wrong with the server')
    }
  }
}

export async function sendFile(res: ServerResponse, pathname: string) {
  const data = await fs.promises.readFile(pathname)
  const ext = pathname.split('.').pop()
  const contentTypeMap: Record<string, string> = {
    js: 'application/javascript',
    ico: 'image/x-icon',
  }
  res.writeHead(200, {
    'Content-Type': (ext && contentTypeMap[ext]) || '',
  })
  res.end(data)
}

export async function sendDirectory(res: ServerResponse, pathname: string) {
  const fileList = await fs.promises.readdir(pathname, { withFileTypes: true })
  // 相对路径，如 http://localhost:8088/static/example 相对包根目录的结果为 'static/example'
  const relativePath = path.relative(path.dirname(STATIC_DIR), pathname)

  // 构造返回的html结构体
  let content = '<ul>'
  fileList.forEach((file) => {
    const filePath = path.join('/', relativePath, file.name) // /static/example/test.txt
    content += `
      <li>
        <a href=${filePath}>${file.name}${file.isDirectory() ? '/' : ''}
        </a>
      </li>`
  })
  content += '</ul>'

  res.end(`<h1>Content of ${relativePath || 'root directory'}:</h1>${content}`)
}
