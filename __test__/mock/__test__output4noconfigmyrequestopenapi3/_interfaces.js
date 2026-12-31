import Mock from 'better-mock'
export function ApiResponseComPageToDoEventResp() {
  return {
    code: 200,
    data: ComPageToDoEventResp(),
    timestamp: '@datetime',
  }
}
export function ApiResponseMapStringObject() {
  return {
    code: 200,
    data: { key: ApiResponseMapStringObjectDataValue() },
  }
}
export function ApiResponseMapStringObjectDataValue() {}
export function ApiResponseObject() {
  return {
    code: 200,
    data: ApiResponseObjectData(),
    success: '@boolean',
    timestamp: '@datetime',
  }
}
export function ApiResponseObjectData() {}
export function ApiResponseUserResp() {
  return {
    code: 200,
    data: UserResp(),
    msg: '@string(5,50)',
  }
}
export function Attach() {
  return {
    fileUrl: '@image(200x100, @color, @color)',
  }
}
export function CommentInfo() {
  return {
    'attaches|1-20': [Attach()],
    content: '@string(5,50)',
    type: '@string(5,50)',
  }
}
export function ComPageToDoEventResp() {
  return {
    'records|1-20': [ToDoEventResp()],
    size: '20',
    total: () => {
      return +this?.size * 10 || 100
    },
  }
}
export function EdgeComposition() {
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
    mapAny: { key: '' },
    mapFalse: {},
    mapRef: { key: EdgeLeaf() },
    'nestedArray|1-20': [[EdgeLeaf()]],
    notProp: '',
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
export function EdgeCompositionAllOfProp() {
  return {
    baseId: '@guid',
    extra: /A|B/,
    nested: '@boolean',
  }
}
export function EdgeCompositionDependentProp() {
  return {
    detail: EdgeLeaf(),
    kind: '@string(5,50)',
  }
}
export function EdgeCompositionFormats() {
  return {
    byteVal: '@string(5,50)',
    decimalVal: '@string(5,50)',
    emailVal: '@email',
    legacyVal: '@string(5,50)',
    passwordVal: '@string(5,50)',
    timeVal: '@string(5,50)',
    unknownFormatVal: '@string(5,50)',
    uuidVal: '@string(5,50)',
    writeOnlyVal: '@string(5,50)',
  }
}
export function EdgeCompositionItemsObjectItem() {
  return {
    title: '@ctitle(5,10)',
  }
}
export function EdgeLeaf() {
  return {
    code: 200,
    label: '@string(5,50)',
  }
}
export function EdgeRecursive(n = 2) {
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
export function EventInfo() {
  return {
    'owners|1-20': [UserNamePair()],
    snapshot: ToDoDO(),
    type: '@string(5,50)',
    userId: '@guid',
  }
}
export function Ext1ExternalInner() {
  return {
    extCode: '@string(5,50)',
  }
}
export function Ext1ExternalLeaf() {
  return {
    extName: '@ctitle(5,10)',
    local: Ext1ExternalInner(),
  }
}
export function Ext1ExternalRoot() {
  return {
    leaf: Ext1ExternalLeaf(),
    main: Ext2EdgeLeaf(),
  }
}
export function Ext2EdgeLeaf() {
  return {
    code: 200,
    label: '@string(5,50)',
  }
}
export function ForwardInfo() {
  return {
    'attaches|1-20': [Attach()],
    content: '@string(5,50)',
    'curOwners|1-20': [ToDoOwner()],
    type: '@string(5,50)',
  }
}
export function RecommendBusinessPlanDTO() {
  return {
    distance: '@string(5,50)',
    handlerName: '@ctitle(5,10)',
    maxCount: '@integer(3,1000)',
    planDate: '@datetime',
    tenantId: '@guid',
  }
}
export function SpecialCommentResp() {
  return {
    content: '@string(5,50)',
  }
}
export function ToDoDO() {
  return {
    'attaches|1-20': [Attach()],
    created: '@datetime',
    deadline: '@string(5,50)',
    extra: ToDoExtraInfo(),
    id: '@guid',
    isNotice: '@boolean',
    priority: '@integer(3,1000)',
    state: /CLOSED|FINISHED|OPENING/,
    tenantType: /ENTERPRISE|PLATFORM/,
    workload: '@integer(3,1000)',
  }
}
export function ToDoEntryInfo() {}
export function ToDoEventResp() {
  return {
    created: '@datetime',
    id: '@guid',
    identifier: /CLOSED|CREATED|FORWARDED/,
    operator: '@string(5,50)',
    payload: CommentInfo(),
  }
}
export function ToDoExtraInfo() {
  return {
    entryInfo: ToDoEntryInfo(),
    relInfo: ToDoRelInfo(),
  }
}
export function ToDoOwner() {
  return {
    toDoState: /CLOSED|FINISHED|OPENING/,
    userId: '@guid',
    userName: '@cname',
  }
}
export function ToDoRelInfo() {}
export function UpdateUserReq() {
  return {
    name: '@ctitle(5,10)',
  }
}
export function UploadResult() {
  return {
    url: '@url',
  }
}
export function UserNamePair() {
  return {
    userId: '@guid',
    userName: '@cname',
  }
}
export function UserResp() {
  return {
    extra: '@string(5,50)',
    id: '@guid',
    name: '@ctitle(5,10)',
    status: /ACTIVE|DISABLED/,
    'tags|1-20': ['@string(5,50)'],
  }
}
