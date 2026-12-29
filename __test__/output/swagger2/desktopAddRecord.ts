const request: any = () => {}
import type { FileSystemResource, PageDesktopAddRecordReq } from './_interfaces.ts'

/** 导出未激活成员甬道 */
export function desktopAddRecordExportPost(data: PageDesktopAddRecordReq): Promise<FileSystemResource> {
  return request.post('/api/desktopAddRecord/export', data)
}
