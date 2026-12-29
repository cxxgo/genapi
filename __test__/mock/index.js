import Mock from 'better-mock'

Mock.setup({
  timeout: '200-500',
})

import * as __test__outputswagger2emoCenter from './__test__outputswagger2/emoCenter.js'
import * as __test__outputswagger2happyPlan from './__test__outputswagger2/happyPlan.js'
import * as __test__outputswagger2mobile from './__test__outputswagger2/mobile.js'
import * as __test__outputswagger2emo from './__test__outputswagger2/emo.js'
import * as __test__outputswagger2import from './__test__outputswagger2/import.js'
import * as __test__outputswagger2hiall from './__test__outputswagger2/hiall.js'
import * as __test__outputswagger2desktopAddRecord from './__test__outputswagger2/desktopAddRecord.js'
import * as __test__outputswagger2file from './__test__outputswagger2/file.js'
import * as __test__outputswagger2keyBorard from './__test__outputswagger2/keyBorard.js'
import * as __test__outputswagger2thk from './__test__outputswagger2/thk.js'
import * as __test__outputswagger2empower from './__test__outputswagger2/empower.js'
import * as __test__outputswagger2job from './__test__outputswagger2/job.js'
import * as __test__outputswagger2sysDict from './__test__outputswagger2/sysDict.js'
import * as __test__outputswagger2greenBook from './__test__outputswagger2/greenBook.js'
import * as __test__outputswagger2birdf2f from './__test__outputswagger2/birdf2f.js'
import * as __test__outputswagger2request from './__test__outputswagger2/request.js'
import * as __test__outputswagger2token from './__test__outputswagger2/token.js'
import * as __test__outputopenapi3user from './__test__outputopenapi3/user.js'
import * as __test__outputopenapi3todo from './__test__outputopenapi3/todo.js'
import * as __test__outputopenapi3test from './__test__outputopenapi3/test.js'
import * as __test__outputopenapi3sms from './__test__outputopenapi3/sms.js'
import * as __test__outputopenapi3businessSubscribe from './__test__outputopenapi3/businessSubscribe.js'
import * as __test__outputopenapi3sso from './__test__outputopenapi3/sso.js'
import * as __test__outputswagger2customswagger2CustomApi from './__test__outputswagger2custom/swagger2CustomApi.js'
import * as __test__outputopenapi3customopenapi3CustomApi from './__test__outputopenapi3custom/openapi3CustomApi.js'
Mock.mock(
  /\/Emo-Center\/api\/admin\/job-Category\/\/byParentIds/,
  'get',
  __test__outputswagger2emoCenter.emoCenterApiAdminJobCategoryByParentIdsGet
)
Mock.mock(
  /\/emo-center\/api\/empower\/enterpriseRe\/upEntReSet\/.*/,
  'post',
  __test__outputswagger2emoCenter.emoCenterApiEmpowerEnterpriseReUpEntReSetEnterpriseIdPost
)
Mock.mock(/\/emo-center\/api\/enterprise\/list/, 'get', __test__outputswagger2emoCenter.emoCenterApiEnterpriseListGet)
Mock.mock(
  /\/emo-center\/api\/feeRule\/getCooperateTypeIdsByFeeId/,
  'get',
  __test__outputswagger2emoCenter.emoCenterApiFeeRuleGetCooperateTypeIdsByFeeIdGet
)
Mock.mock(
  /\/emo-center\/api\/searchRecord\/deleteByKeywords/,
  'post',
  __test__outputswagger2emoCenter.emoCenterApiSearchRecordDeleteByKeywordsPost
)
Mock.mock(
  /\/emo-center\/api\/v1\/tasty\/work-history\/.*/,
  'delete',
  __test__outputswagger2emoCenter.emoCenterApiV1TastyWorkHistoryIdDelete
)
Mock.mock(/\/api\/emo-center\/auth\/execute/, 'put', __test__outputswagger2emoCenter.emoCenterAuthExecutePut)
Mock.mock(/\/api\/emo-center\/effective\/dept/, 'get', __test__outputswagger2emoCenter.emoCenterEffectiveDeptGet)
Mock.mock(/\/api\/emo-center\/white\/get\/.*/, 'get', __test__outputswagger2emoCenter.emoCenterWhiteGetWhiteIdGet)
Mock.mock(/\/api\/happyPlan\/addCustomer/, 'get', __test__outputswagger2happyPlan.happyPlanAddCustomerGet)
Mock.mock(/\/api\/mobile\/person\/resume\//, 'get', __test__outputswagger2mobile.mobilePersonResumeGet)
Mock.mock(/\/api\/emo\/emo\/employee\/tree/, 'get', __test__outputswagger2emo.emoEmoEmployeeTreeGet)
Mock.mock(
  /\/api\/import\/business-configs\/.*/,
  'get',
  __test__outputswagger2import.importBusinessConfigsBusinessKeyGet
)
Mock.mock(
  /\/api\/import\/business-configs\/.*/,
  'put',
  __test__outputswagger2import.importBusinessConfigsBusinessKeyPut
)
Mock.mock(/\/api\/hiall\/oftenContact/, 'post', __test__outputswagger2hiall.hiallOftenContactPost)
Mock.mock(/\/api\/desktopAddRecord\/export/, 'post', __test__outputswagger2desktopAddRecord.desktopAddRecordExportPost)
Mock.mock(/\/api\/file\/upload/, 'post', __test__outputswagger2file.fileUploadPost)
Mock.mock(/\/api\/keyBorard\/catInfo/, 'get', __test__outputswagger2keyBorard.keyBorardCatInfoGet)
Mock.mock(
  /\/thk\/api\/v1\/config\/credential-standard\/upload/,
  'post',
  __test__outputswagger2thk.thkApiV1ConfigCredentialStandardUploadPost
)
Mock.mock(/\/thk\/api\/v1\/tasty\/credential/, 'get', __test__outputswagger2thk.thkApiV1TastyCredentialGet)
Mock.mock(
  /\/api\/empower\/doorRe\/desktopOper\/em\/.*/,
  'get',
  __test__outputswagger2empower.empowerDoorReDesktopOperEmTypeGet
)
Mock.mock(/\/api\/job\/addDesktop/, 'post', __test__outputswagger2job.jobAddDesktopPost)
Mock.mock(/\/api\/sys-dict\/v1\/.*\/list\/page/, 'post', __test__outputswagger2sysDict.sysDictV1TypeListPagePost)
Mock.mock(/\/api\/greenBook\/listGratefulInfo/, 'get', __test__outputswagger2greenBook.greenBookListGratefulInfoGet)
Mock.mock(/\/api\/birdf2f\/api\/birdf2f\/list/, 'post', __test__outputswagger2birdf2f.birdf2fApiBirdf2fListPost)
Mock.mock(/\/api\/request\/approve/, 'post', __test__outputswagger2request.requestApprovePost)
Mock.mock(/\/api\/token\/addTokenToShangyunCache/, 'post', __test__outputswagger2token.tokenAddTokenToShangyunCachePost)
Mock.mock(/\/api\/token\/checkToken/, 'post', __test__outputswagger2token.tokenCheckTokenPost)
Mock.mock(/\/api\/user\/list/, 'get', __test__outputopenapi3user.userListGet)
Mock.mock(/\/api\/user\/upload/, 'post', __test__outputopenapi3user.userUploadPost)
Mock.mock(/\/api\/user\/.*/, 'get', __test__outputopenapi3user.userUserIdGet)
Mock.mock(/\/api\/user\/.*/, 'put', __test__outputopenapi3user.userUserIdPut)
Mock.mock(/\/api\/todo\/event\/list/, 'get', __test__outputopenapi3todo.todoEventListGet)
Mock.mock(/\/api\/test\/get/, 'get', __test__outputopenapi3test.testGetGet)
Mock.mock(/\/api\/test\/recommendBusinessTest/, 'post', __test__outputopenapi3test.testRecommendBusinessTestPost)
Mock.mock(
  /\/api\/test\/searchBusinessProjectDistince/,
  'get',
  __test__outputopenapi3test.testSearchBusinessProjectDistinceGet
)
Mock.mock(/\/api\/test\/updateEsDataBatch/, 'get', __test__outputopenapi3test.testUpdateEsDataBatchGet)
Mock.mock(/\/api\/sms\/create\/.*/, 'get', __test__outputopenapi3sms.smsCreateVerificationEnumGet)
Mock.mock(
  /\/api\/businessSubscribe\/pushList/,
  'get',
  __test__outputopenapi3businessSubscribe.businessSubscribePushListGet
)
Mock.mock(/\/sso\/logout/, 'get', __test__outputopenapi3sso.ssoLogoutGet)
Mock.mock(
  /\/prefix\/api\/birdf2f\/api\/birdf2f\/list/,
  'post',
  __test__outputswagger2customswagger2CustomApi.birdf2fApiBirdf2fListPost
)
Mock.mock(
  /\/prefix\/api\/desktopAddRecord\/export/,
  'post',
  __test__outputswagger2customswagger2CustomApi.desktopAddRecordExportPost
)
Mock.mock(
  /\/prefix\/Emo-Center\/api\/admin\/job-Category\/\/byParentIds/,
  'get',
  __test__outputswagger2customswagger2CustomApi.emoCenterApiAdminJobCategoryByParentIdsGet
)
Mock.mock(
  /\/prefix\/emo-center\/api\/empower\/enterpriseRe\/upEntReSet\/.*/,
  'post',
  __test__outputswagger2customswagger2CustomApi.emoCenterApiEmpowerEnterpriseReUpEntReSetEnterpriseIdPost
)
Mock.mock(
  /\/prefix\/emo-center\/api\/enterprise\/list/,
  'get',
  __test__outputswagger2customswagger2CustomApi.emoCenterApiEnterpriseListGet
)
Mock.mock(
  /\/prefix\/emo-center\/api\/feeRule\/getCooperateTypeIdsByFeeId/,
  'get',
  __test__outputswagger2customswagger2CustomApi.emoCenterApiFeeRuleGetCooperateTypeIdsByFeeIdGet
)
Mock.mock(
  /\/prefix\/emo-center\/api\/searchRecord\/deleteByKeywords/,
  'post',
  __test__outputswagger2customswagger2CustomApi.emoCenterApiSearchRecordDeleteByKeywordsPost
)
Mock.mock(
  /\/prefix\/emo-center\/api\/v1\/tasty\/work-history\/.*/,
  'delete',
  __test__outputswagger2customswagger2CustomApi.emoCenterApiV1TastyWorkHistoryIdDelete
)
Mock.mock(
  /\/prefix\/api\/emo-center\/auth\/execute/,
  'put',
  __test__outputswagger2customswagger2CustomApi.emoCenterAuthExecutePut
)
Mock.mock(
  /\/prefix\/api\/emo-center\/effective\/dept/,
  'get',
  __test__outputswagger2customswagger2CustomApi.emoCenterEffectiveDeptGet
)
Mock.mock(
  /\/prefix\/api\/emo-center\/white\/get\/.*/,
  'get',
  __test__outputswagger2customswagger2CustomApi.emoCenterWhiteGetWhiteIdGet
)
Mock.mock(
  /\/prefix\/api\/emo\/emo\/employee\/tree/,
  'get',
  __test__outputswagger2customswagger2CustomApi.emoEmoEmployeeTreeGet
)
Mock.mock(
  /\/prefix\/api\/empower\/doorRe\/desktopOper\/em\/.*/,
  'get',
  __test__outputswagger2customswagger2CustomApi.empowerDoorReDesktopOperEmTypeGet
)
Mock.mock(/\/prefix\/api\/file\/upload/, 'post', __test__outputswagger2customswagger2CustomApi.fileUploadPost)
Mock.mock(
  /\/prefix\/api\/greenBook\/listGratefulInfo/,
  'get',
  __test__outputswagger2customswagger2CustomApi.greenBookListGratefulInfoGet
)
Mock.mock(
  /\/prefix\/api\/happyPlan\/addCustomer/,
  'get',
  __test__outputswagger2customswagger2CustomApi.happyPlanAddCustomerGet
)
Mock.mock(
  /\/prefix\/api\/hiall\/oftenContact/,
  'post',
  __test__outputswagger2customswagger2CustomApi.hiallOftenContactPost
)
Mock.mock(
  /\/prefix\/api\/import\/business-configs\/.*/,
  'get',
  __test__outputswagger2customswagger2CustomApi.importBusinessConfigsBusinessKeyGet
)
Mock.mock(
  /\/prefix\/api\/import\/business-configs\/.*/,
  'put',
  __test__outputswagger2customswagger2CustomApi.importBusinessConfigsBusinessKeyPut
)
Mock.mock(/\/prefix\/api\/job\/addDesktop/, 'post', __test__outputswagger2customswagger2CustomApi.jobAddDesktopPost)
Mock.mock(/\/prefix\/api\/keyBorard\/catInfo/, 'get', __test__outputswagger2customswagger2CustomApi.keyBorardCatInfoGet)
Mock.mock(
  /\/prefix\/api\/mobile\/person\/resume\//,
  'get',
  __test__outputswagger2customswagger2CustomApi.mobilePersonResumeGet
)
Mock.mock(/\/prefix\/api\/request\/approve/, 'post', __test__outputswagger2customswagger2CustomApi.requestApprovePost)
Mock.mock(
  /\/prefix\/api\/sys-dict\/v1\/.*\/list\/page/,
  'post',
  __test__outputswagger2customswagger2CustomApi.sysDictV1TypeListPagePost
)
Mock.mock(
  /\/prefix\/api\/token\/addTokenToShangyunCache/,
  'post',
  __test__outputswagger2customswagger2CustomApi.tokenAddTokenToShangyunCachePost
)
Mock.mock(/\/prefix\/api\/token\/checkToken/, 'post', __test__outputswagger2customswagger2CustomApi.tokenCheckTokenPost)
Mock.mock(
  /\/prefix\/thk\/api\/v1\/config\/credential-standard\/upload/,
  'post',
  __test__outputswagger2customswagger2CustomApi.v1ConfigCredentialStandardUploadPost
)
Mock.mock(
  /\/prefix\/thk\/api\/v1\/tasty\/credential/,
  'get',
  __test__outputswagger2customswagger2CustomApi.v1TastyCredentialGet
)
Mock.mock(
  /\/prefix\/api\/businessSubscribe\/pushList/,
  'get',
  __test__outputopenapi3customopenapi3CustomApi.businessSubscribePushListGet
)
Mock.mock(
  /\/prefix\/api\/sms\/create\/.*/,
  'get',
  __test__outputopenapi3customopenapi3CustomApi.smsCreateVerificationEnumGet
)
Mock.mock(/\/prefix\/sso\/logout/, 'get', __test__outputopenapi3customopenapi3CustomApi.ssoLogoutGet)
Mock.mock(/\/prefix\/api\/todo\/event\/list/, 'get', __test__outputopenapi3customopenapi3CustomApi.todoEventListGet)
Mock.mock(/\/prefix\/api\/user\/list/, 'get', __test__outputopenapi3customopenapi3CustomApi.userListGet)
Mock.mock(/\/prefix\/api\/user\/upload/, 'post', __test__outputopenapi3customopenapi3CustomApi.userUploadPost)
Mock.mock(/\/prefix\/api\/user\/.*/, 'get', __test__outputopenapi3customopenapi3CustomApi.userUserIdGet)
Mock.mock(/\/prefix\/api\/user\/.*/, 'put', __test__outputopenapi3customopenapi3CustomApi.userUserIdPut)
