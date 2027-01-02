function ApiResponseComPageProjectMemberResp() {
  return {
    current: '@integer(1,10)',
    'records|1-20': [ProjectMemberResp()],
    size: '20',
    total: () => {
      return +this?.size * 10 || 100
    },
  }
}
function ApiResponseComPageToDoEventResp() {
  return {
    code: 200,
    data: ComPageToDoEventResp(),
    timestamp: '@integer(1600000000,1800000000)',
  }
}
function ApiResponseLegalProjectResp() {
  return {
    caseName: '@ctitle(5,10)',
    closeInfo: '@string(5,50)',
    'parties|1-20': ['@string(5,50)'],
  }
}
function ApiResponseMapStringObject() {
  return {
    code: 200,
    data: { key: null },
  }
}
function ApiResponseObject() {
  return {
    code: 200,
    data: null,
    success: '@boolean',
    timestamp: '@integer(1600000000,1800000000)',
  }
}
function ApiResponseStationBDetail() {
  return {
    stationBFlag: '@string(5,50)',
  }
}
function ApiResponseUserResp() {
  return {
    code: 200,
    data: UserResp(),
    msg: '@ctitle(10,50)',
  }
}
function Attach() {
  return {
    fileUrl: '@image(200x100, @color, @color)',
  }
}
function CommentInfo() {
  return {
    'attaches|1-20': [Attach()],
    content: '@ctitle(10,50)',
    type: '@string(5,50)',
  }
}
function ComPageToDoEventResp() {
  return {
    'records|1-20': [ToDoEventResp()],
    size: '20',
    total: () => {
      return +this?.size * 10 || 100
    },
  }
}
function EdgeComposition() {
  return {
    allOfProp: EdgeCompositionAllOfProp(),
    anyOfProp: EdgeLeaf(),
    constProp: /FIXED/,
    dependentProp: EdgeCompositionDependentProp(),
    discriminated: CommentInfo(),
    'enumArray|1-20': ['P'],
    enumProp: /X|Y/,
    externalRef: Ext1ExternalLeaf(),
    formats: EdgeCompositionFormats(),
    ifThenElseProp: EdgeLeaf(),
    'itemsObject|1-20': [EdgeCompositionItemsObjectItem()],
    'itemsUnion|1-20': [EdgeLeaf()],
    mapAny: { key: null },
    mapFalse: {},
    mapRef: { key: EdgeLeaf() },
    'nestedArray|1-20': [[EdgeLeaf()]],
    notProp: null,
    nullableProp: '@string(5,50)',
    oneOfProp: CommentInfo(),
    prefixItems: [EdgeLeaf()],
    recursive: EdgeRecursive(),
    'topRefArray|1-20': [EdgeLeaf()],
    topRefEnum: /GREEN|RED/,
    topRefMap: { key: EdgeLeaf() },
    topRefUnion: EdgeLeaf(),
    typeArrayProp: '@string(5,50)',
  }
}
function EdgeCompositionAllOfProp() {
  return {
    baseId: '@guid',
    extra: /A|B/,
    nested: '@boolean',
  }
}
function EdgeCompositionDependentProp() {
  return {
    detail: EdgeLeaf(),
    kind: '@string(5,50)',
  }
}
function EdgeCompositionFormats() {
  return {
    byteVal: '@string(5,50)',
    decimalVal: '@string(5,50)',
    emailVal: '@email',
    legacyVal: '@string(5,50)',
    passwordVal: '@string(5,50)',
    timeVal: '@datetime',
    typeBooleanNoFormat: '@boolean',
    typeBooleanNoFormat_Enabled: '@boolean',
    typeBooleanNoFormat_Valid: '@boolean',
    typeIntegerFormatInt8: '@integer(3,1000)',
    typeIntegerFormatInt16: '@integer(3,1000)',
    typeIntegerFormatInt32: '@integer(3,1000)',
    typeIntegerFormatInt64: '@integer(3,1000)',
    typeIntegerFormatUint32: '@integer(3,1000)',
    typeIntegerFormatUint64: '@integer(3,1000)',
    typeIntegerNoFormat: '@integer(3,1000)',
    typeNumberFormatCustom: '@integer(3,1000)',
    typeNumberFormatDecimal: '@integer(3,1000)',
    typeNumberFormatDecimal128: '@integer(3,1000)',
    typeNumberFormatDouble: '@integer(3,1000)',
    typeNumberFormatFloat: '@integer(3,1000)',
    typeNumberFormatInt64: '@integer(3,1000)',
    typeNumberNoFormat: '@integer(3,1000)',
    typeNumberNoFormat_Age: '@integer(18,60)',
    typeNumberNoFormat_Count: '@integer(10,10000)',
    typeNumberNoFormat_Distance: '@float(1,1000)',
    typeNumberNoFormat_Hour: '@integer(0,300)',
    typeNumberNoFormat_Id: '@integer(1,10000)',
    typeNumberNoFormat_Max: '@integer(0,300)',
    typeNumberNoFormat_Min: '@integer(0,300)',
    typeNumberNoFormat_Minute: '@integer(0,300)',
    typeNumberNoFormat_Page: '@integer(1,10)',
    typeNumberNoFormat_Price: '@float(1,1000)',
    typeNumberNoFormat_Ratio: '@float(0,1)',
    typeNumberNoFormat_Score: '@integer(60,100)',
    typeNumberNoFormat_Second: '@integer(0,300)',
    typeNumberNoFormat_Size: '@integer(10,50)',
    typeNumberNoFormat_Sort: '@integer(1,100)',
    typeNumberNoFormat_Status: '@integer(0,3)',
    typeNumberNoFormat_Timestamp: '@integer(1600000000,1800000000)',
    typeNumberNoFormat_Year: '@integer(2000,2027)',
    typeStringFormatBinary: null,
    typeStringFormatByte: '@string(5,50)',
    typeStringFormatCustom: '@string(5,50)',
    typeStringFormatDate: '@datetime',
    typeStringFormatDateTime: '@datetime',
    typeStringFormatDecimal: '@string(5,50)',
    typeStringFormatDouble: '@string(5,50)',
    typeStringFormatEmail: '@email',
    typeStringFormatHostname: '@string(5,50)',
    typeStringFormatInt64: '@string(5,50)',
    typeStringFormatIpv4: '@ip',
    typeStringFormatPassword: '@string(5,50)',
    typeStringFormatTime: '@datetime',
    typeStringFormatUint64: '@string(5,50)',
    typeStringFormatUri: '@string(5,50)',
    typeStringFormatUrl: '@image(200x100, @color, @color)',
    typeStringFormatUuid: '@guid',
    typeStringNoFormat: '@string(5,50)',
    typeStringNoFormat_Address: '@county(true)',
    typeStringNoFormat_Area: '@city(true)',
    typeStringNoFormat_Avatar: '@image(200x100, @color, @color)',
    typeStringNoFormat_City: '@city',
    typeStringNoFormat_Color: '@color',
    typeStringNoFormat_Count: /^(?:[1-9]\d{1,3}|10000)$/,
    typeStringNoFormat_CreatedAt: '@datetime',
    typeStringNoFormat_Department: /财务部|研发部|产品部|设计部|技术部|测试部|运维部|品牌部|企划部|人事部/,
    typeStringNoFormat_Description: '@ctitle(10,50)',
    typeStringNoFormat_Distance: /^\d{1,4}(\.\d{1,2})?$/,
    typeStringNoFormat_Email: '@email',
    typeStringNoFormat_Hour: /^(?:[0-9]|[1-9]\d|[12]\d{2}|300)$/,
    typeStringNoFormat_Id: '@guid',
    typeStringNoFormat_Ip: '@ip',
    typeStringNoFormat_Max: /^(?:[0-9]|[1-9]\d|[12]\d{2}|300)$/,
    typeStringNoFormat_Org: /财务部|研发部|产品部|设计部|技术部|测试部|运维部|品牌部|企划部|人事部/,
    typeStringNoFormat_Organization: /财务部|研发部|产品部|设计部|技术部|测试部|运维部|品牌部|企划部|人事部/,
    typeStringNoFormat_OrgName: /财务部|研发部|产品部|设计部|技术部|测试部|运维部|品牌部|企划部|人事部/,
    typeStringNoFormat_Phone: /1[3-9]\d{9}/,
    typeStringNoFormat_Province: '@province',
    typeStringNoFormat_Ratio: /^(?:0|1|0\.\d+)$/,
    typeStringNoFormat_Status: /^[0-3]$/,
    typeStringNoFormat_Title: '@ctitle(5,10)',
    typeStringNoFormat_Username: '@cname',
    typeStringNoFormat_Uuid: '@guid',
    unknownFormatVal: '@string(5,50)',
    uuidVal: '@guid',
    writeOnlyVal: '@string(5,50)',
  }
}
function EdgeCompositionItemsObjectItem() {
  return {
    title: '@ctitle(5,10)',
  }
}
function EdgeLeaf() {
  return {
    code: 200,
    label: '@ctitle(5,10)',
  }
}
function EdgeRecursive(n = 2) {
  if (n <= 0) {
    return {
      name: '@ctitle(5,10)',
    }
  }
  n = n - 1

  return {
    'children|1-20': [EdgeRecursive(n)],
    name: '@ctitle(5,10)',
  }
}
function EventInfo() {
  return {
    'owners|1-20': [UserNamePair()],
    snapshot: ToDoDO(),
    type: '@string(5,50)',
    userId: '@integer(1,10000)',
  }
}
function Ext1ExternalInner() {
  return {
    extCode: '@integer(3,1000)',
  }
}
function Ext1ExternalLeaf() {
  return {
    extName: '@ctitle(5,10)',
    local: Ext1ExternalInner(),
  }
}
function Ext1ExternalRoot() {
  return {
    leaf: Ext1ExternalLeaf(),
    main: Ext2EdgeLeaf(),
  }
}
function Ext2EdgeLeaf() {
  return {
    code: 200,
    label: '@ctitle(5,10)',
  }
}
function ForwardInfo() {
  return {
    'attaches|1-20': [Attach()],
    content: '@ctitle(10,50)',
    'curOwners|1-20': [ToDoOwner()],
    type: '@string(5,50)',
  }
}
function ProjectMemberResp() {
  return {
    roleName: '@ctitle(5,10)',
    userName: '@cname',
  }
}
function RecommendBusinessPlanDTO() {
  return {
    distance: '@float(1,1000)',
    handlerName: '@cname',
    maxCount: '@integer(10,10000)',
    planDate: '@datetime',
    tenantId: '@integer(1,10000)',
  }
}
function SpecialCommentResp() {
  return {
    content: '@ctitle(10,50)',
  }
}
function ToDoDO() {
  return {
    'attaches|1-20': [Attach()],
    created: '@datetime',
    deadline: '@string(5,50)',
    extra: ToDoExtraInfo(),
    id: '@integer(1,10000)',
    isNotice: '@boolean',
    priority: '@integer(1,100)',
    state: /CLOSED|FINISHED|OPENING/,
    tenantType: /ENTERPRISE|PLATFORM/,
    workload: '@integer(3,1000)',
  }
}
function ToDoEventResp() {
  return {
    created: '@datetime',
    id: '@integer(1,10000)',
    identifier: /CLOSED|CREATED|FORWARDED/,
    operator: '@cname',
    payload: CommentInfo(),
  }
}
function ToDoExtraInfo() {
  return {
    entryInfo: null,
    relInfo: null,
  }
}
function ToDoOwner() {
  return {
    toDoState: /CLOSED|FINISHED|OPENING/,
    userId: '@integer(1,10000)',
    userName: '@cname',
  }
}
function UpdateUserReq() {
  return {
    name: '@ctitle(5,10)',
  }
}
function UploadResult() {
  return {
    url: '@url',
  }
}
function UserNamePair() {
  return {
    userId: '@integer(1,10000)',
    userName: '@cname',
  }
}
function UserResp() {
  return {
    extra: '@string(5,50)',
    id: '@integer(1,10000)',
    name: '@ctitle(5,10)',
    status: /ACTIVE|DISABLED/,
    'tags|1-20': ['@string(5,50)'],
  }
}
module.exports = {
  ApiResponseComPageProjectMemberResp,
  ApiResponseComPageToDoEventResp,
  ApiResponseLegalProjectResp,
  ApiResponseMapStringObject,
  ApiResponseObject,
  ApiResponseStationBDetail,
  ApiResponseUserResp,
  Attach,
  CommentInfo,
  ComPageToDoEventResp,
  EdgeComposition,
  EdgeCompositionAllOfProp,
  EdgeCompositionDependentProp,
  EdgeCompositionFormats,
  EdgeCompositionItemsObjectItem,
  EdgeLeaf,
  EdgeRecursive,
  EventInfo,
  Ext1ExternalInner,
  Ext1ExternalLeaf,
  Ext1ExternalRoot,
  Ext2EdgeLeaf,
  ForwardInfo,
  ProjectMemberResp,
  RecommendBusinessPlanDTO,
  SpecialCommentResp,
  ToDoDO,
  ToDoEventResp,
  ToDoExtraInfo,
  ToDoOwner,
  UpdateUserReq,
  UploadResult,
  UserNamePair,
  UserResp,
}
