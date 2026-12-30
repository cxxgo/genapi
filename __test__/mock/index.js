import Mock from 'better-mock'

Mock.setup({
  timeout: '200-500',
})

import * as __test__outputdefaultswagger2sample from './__test__outputdefaultswagger2/sample.js'
import * as __test__outputdefaultswagger2happyPlan from './__test__outputdefaultswagger2/happyPlan.js'
import * as __test__outputdefaultswagger2mobile from './__test__outputdefaultswagger2/mobile.js'
import * as __test__outputdefaultswagger2emoCenter from './__test__outputdefaultswagger2/emoCenter.js'
import * as __test__outputdefaultswagger2import from './__test__outputdefaultswagger2/import.js'
import * as __test__outputdefaultopenapi3sample from './__test__outputdefaultopenapi3/sample.js'
import * as __test__outputdefaultopenapi3test from './__test__outputdefaultopenapi3/test.js'
import * as __test__outputdefaultopenapi3user from './__test__outputdefaultopenapi3/user.js'
import * as __test__outputdefaultopenapi3sms from './__test__outputdefaultopenapi3/sms.js'
import * as __test__outputdefaultopenapi3todo from './__test__outputdefaultopenapi3/todo.js'
import * as __test__outputwithcontenttypeswagger2index from './__test__outputwithcontenttypeswagger2/index.js'
import * as __test__outputwithcontenttypeopenapi3index from './__test__outputwithcontenttypeopenapi3/index.js'
import * as __test__outputnoconfigswagger2index from './__test__outputnoconfigswagger2/index.js'
import * as __test__outputnoconfigopenapi3index from './__test__outputnoconfigopenapi3/index.js'
import * as __test__outputnoconfigwithcontenttypeswagger2index from './__test__outputnoconfigwithcontenttypeswagger2/index.js'
import * as __test__outputnoconfigwithcontenttypeopenapi3index from './__test__outputnoconfigwithcontenttypeopenapi3/index.js'
import * as __test__outputcustomclientswagger2index from './__test__outputcustomclientswagger2/index.js'
import * as __test__outputcustomclientopenapi3index from './__test__outputcustomclientopenapi3/index.js'
import * as __test__outputcustomapibodyswagger2index from './__test__outputcustomapibodyswagger2/index.js'
import * as __test__outputcustomapibodyopenapi3index from './__test__outputcustomapibodyopenapi3/index.js'
Mock.mock(/\/api\/sample\/all-path\/.*\/.*/, 'get', __test__outputdefaultswagger2sample.sampleAllPathTenantIdUserIdGet)
Mock.mock(/\/api\/sample\/body-array/, 'post', __test__outputdefaultswagger2sample.sampleBodyArrayPost)
Mock.mock(/\/api\/sample\/body-object/, 'post', __test__outputdefaultswagger2sample.sampleBodyObjectPost)
Mock.mock(/\/api\/sample\/content-type/, 'post', __test__outputdefaultswagger2sample.sampleContentTypePost)
Mock.mock(/\/api\/sample\/empty/, 'get', __test__outputdefaultswagger2sample.sampleEmptyGet)
Mock.mock(/\/api\/sample\/form-data-array/, 'post', __test__outputdefaultswagger2sample.sampleFormDataArrayPost)
Mock.mock(/\/api\/sample\/mixed-path-body\/.*/, 'post', __test__outputdefaultswagger2sample.sampleMixedPathBodyIdPost)
Mock.mock(
  /\/api\/sample\/output-array-primitive/,
  'get',
  __test__outputdefaultswagger2sample.sampleOutputArrayPrimitiveGet
)
Mock.mock(/\/api\/sample\/output-boolean/, 'get', __test__outputdefaultswagger2sample.sampleOutputBooleanGet)
Mock.mock(/\/api\/sample\/output-empty/, 'get', __test__outputdefaultswagger2sample.sampleOutputEmptyGet)
Mock.mock(/\/api\/sample\/output-int64/, 'get', __test__outputdefaultswagger2sample.sampleOutputInt64Get)
Mock.mock(/\/api\/sample\/output-number/, 'get', __test__outputdefaultswagger2sample.sampleOutputNumberGet)
Mock.mock(/\/api\/sample\/output-string/, 'get', __test__outputdefaultswagger2sample.sampleOutputStringGet)
Mock.mock(/\/api\/sample\/primitive-params/, 'get', __test__outputdefaultswagger2sample.samplePrimitiveParamsGet)
Mock.mock(/\/api\/sample\/query-body/, 'post', __test__outputdefaultswagger2sample.sampleQueryBodyPost)
Mock.mock(/\/api\/happyPlan\/addCustomer/, 'get', __test__outputdefaultswagger2happyPlan.happyPlanAddCustomerGet)
Mock.mock(/\/api\/mobile\/person\/resume\//, 'get', __test__outputdefaultswagger2mobile.mobilePersonResumeGet)
Mock.mock(
  /\/emo-center\/api\/enterprise\/list/,
  'get',
  __test__outputdefaultswagger2emoCenter.emoCenterApiEnterpriseListGet
)
Mock.mock(
  /\/emo-center\/api\/v1\/tasty\/work-history\/.*/,
  'delete',
  __test__outputdefaultswagger2emoCenter.emoCenterApiV1TastyWorkHistoryIdDelete
)
Mock.mock(/\/api\/emo-center\/auth\/execute/, 'put', __test__outputdefaultswagger2emoCenter.emoCenterAuthExecutePut)
Mock.mock(/\/api\/emo-center\/effective\/dept/, 'get', __test__outputdefaultswagger2emoCenter.emoCenterEffectiveDeptGet)
Mock.mock(
  /\/api\/import\/business-configs\/.*/,
  'get',
  __test__outputdefaultswagger2import.importBusinessConfigsBusinessKeyGet
)
Mock.mock(
  /\/api\/import\/business-configs\/.*/,
  'put',
  __test__outputdefaultswagger2import.importBusinessConfigsBusinessKeyPut
)
Mock.mock(/\/api\/sample\/all-path\/.*\/.*/, 'get', __test__outputdefaultopenapi3sample.sampleAllPathTenantIdUserIdGet)
Mock.mock(/\/api\/sample\/body-array/, 'post', __test__outputdefaultopenapi3sample.sampleBodyArrayPost)
Mock.mock(/\/api\/sample\/body-object/, 'post', __test__outputdefaultopenapi3sample.sampleBodyObjectPost)
Mock.mock(/\/api\/sample\/content-type/, 'post', __test__outputdefaultopenapi3sample.sampleContentTypePost)
Mock.mock(/\/api\/sample\/cookie/, 'get', __test__outputdefaultopenapi3sample.sampleCookieGet)
Mock.mock(/\/api\/sample\/empty/, 'get', __test__outputdefaultopenapi3sample.sampleEmptyGet)
Mock.mock(/\/api\/sample\/form-data-array/, 'post', __test__outputdefaultopenapi3sample.sampleFormDataArrayPost)
Mock.mock(/\/api\/sample\/mixed-path-body\/.*/, 'post', __test__outputdefaultopenapi3sample.sampleMixedPathBodyIdPost)
Mock.mock(
  /\/api\/sample\/output-array-primitive/,
  'get',
  __test__outputdefaultopenapi3sample.sampleOutputArrayPrimitiveGet
)
Mock.mock(/\/api\/sample\/output-boolean/, 'get', __test__outputdefaultopenapi3sample.sampleOutputBooleanGet)
Mock.mock(/\/api\/sample\/output-empty/, 'get', __test__outputdefaultopenapi3sample.sampleOutputEmptyGet)
Mock.mock(/\/api\/sample\/output-int64/, 'get', __test__outputdefaultopenapi3sample.sampleOutputInt64Get)
Mock.mock(/\/api\/sample\/output-number/, 'get', __test__outputdefaultopenapi3sample.sampleOutputNumberGet)
Mock.mock(/\/api\/sample\/output-string/, 'get', __test__outputdefaultopenapi3sample.sampleOutputStringGet)
Mock.mock(/\/api\/sample\/primitive-params/, 'get', __test__outputdefaultopenapi3sample.samplePrimitiveParamsGet)
Mock.mock(/\/api\/sample\/query-body/, 'post', __test__outputdefaultopenapi3sample.sampleQueryBodyPost)
Mock.mock(/\/api\/test\/recommendBusinessTest/, 'post', __test__outputdefaultopenapi3test.testRecommendBusinessTestPost)
Mock.mock(/\/api\/user\/list/, 'get', __test__outputdefaultopenapi3user.userListGet)
Mock.mock(/\/api\/sms\/create\/.*/, 'get', __test__outputdefaultopenapi3sms.smsCreateVerificationEnumGet)
Mock.mock(/\/api\/todo\/event\/list/, 'get', __test__outputdefaultopenapi3todo.todoEventListGet)
Mock.mock(
  /\/emo-center\/api\/enterprise\/list/,
  'get',
  __test__outputwithcontenttypeswagger2index.emoCenterApiEnterpriseListGet
)
Mock.mock(
  /\/emo-center\/api\/v1\/tasty\/work-history\/.*/,
  'delete',
  __test__outputwithcontenttypeswagger2index.emoCenterApiV1TastyWorkHistoryIdDelete
)
Mock.mock(/\/api\/emo-center\/auth\/execute/, 'put', __test__outputwithcontenttypeswagger2index.emoCenterAuthExecutePut)
Mock.mock(
  /\/api\/emo-center\/effective\/dept/,
  'get',
  __test__outputwithcontenttypeswagger2index.emoCenterEffectiveDeptGet
)
Mock.mock(/\/api\/happyPlan\/addCustomer/, 'get', __test__outputwithcontenttypeswagger2index.happyPlanAddCustomerGet)
Mock.mock(
  /\/api\/import\/business-configs\/.*/,
  'get',
  __test__outputwithcontenttypeswagger2index.importBusinessConfigsBusinessKeyGet
)
Mock.mock(
  /\/api\/import\/business-configs\/.*/,
  'put',
  __test__outputwithcontenttypeswagger2index.importBusinessConfigsBusinessKeyPut
)
Mock.mock(/\/api\/mobile\/person\/resume\//, 'get', __test__outputwithcontenttypeswagger2index.mobilePersonResumeGet)
Mock.mock(
  /\/api\/sample\/all-path\/.*\/.*/,
  'get',
  __test__outputwithcontenttypeswagger2index.sampleAllPathTenantIdUserIdGet
)
Mock.mock(/\/api\/sample\/body-array/, 'post', __test__outputwithcontenttypeswagger2index.sampleBodyArrayPost)
Mock.mock(/\/api\/sample\/body-object/, 'post', __test__outputwithcontenttypeswagger2index.sampleBodyObjectPost)
Mock.mock(/\/api\/sample\/content-type/, 'post', __test__outputwithcontenttypeswagger2index.sampleContentTypePost)
Mock.mock(/\/api\/sample\/empty/, 'get', __test__outputwithcontenttypeswagger2index.sampleEmptyGet)
Mock.mock(/\/api\/sample\/form-data-array/, 'post', __test__outputwithcontenttypeswagger2index.sampleFormDataArrayPost)
Mock.mock(
  /\/api\/sample\/mixed-path-body\/.*/,
  'post',
  __test__outputwithcontenttypeswagger2index.sampleMixedPathBodyIdPost
)
Mock.mock(
  /\/api\/sample\/output-array-primitive/,
  'get',
  __test__outputwithcontenttypeswagger2index.sampleOutputArrayPrimitiveGet
)
Mock.mock(/\/api\/sample\/output-boolean/, 'get', __test__outputwithcontenttypeswagger2index.sampleOutputBooleanGet)
Mock.mock(/\/api\/sample\/output-empty/, 'get', __test__outputwithcontenttypeswagger2index.sampleOutputEmptyGet)
Mock.mock(/\/api\/sample\/output-int64/, 'get', __test__outputwithcontenttypeswagger2index.sampleOutputInt64Get)
Mock.mock(/\/api\/sample\/output-number/, 'get', __test__outputwithcontenttypeswagger2index.sampleOutputNumberGet)
Mock.mock(/\/api\/sample\/output-string/, 'get', __test__outputwithcontenttypeswagger2index.sampleOutputStringGet)
Mock.mock(/\/api\/sample\/primitive-params/, 'get', __test__outputwithcontenttypeswagger2index.samplePrimitiveParamsGet)
Mock.mock(/\/api\/sample\/query-body/, 'post', __test__outputwithcontenttypeswagger2index.sampleQueryBodyPost)
Mock.mock(
  /\/api\/sample\/all-path\/.*\/.*/,
  'get',
  __test__outputwithcontenttypeopenapi3index.sampleAllPathTenantIdUserIdGet
)
Mock.mock(/\/api\/sample\/body-array/, 'post', __test__outputwithcontenttypeopenapi3index.sampleBodyArrayPost)
Mock.mock(/\/api\/sample\/body-object/, 'post', __test__outputwithcontenttypeopenapi3index.sampleBodyObjectPost)
Mock.mock(/\/api\/sample\/content-type/, 'post', __test__outputwithcontenttypeopenapi3index.sampleContentTypePost)
Mock.mock(/\/api\/sample\/cookie/, 'get', __test__outputwithcontenttypeopenapi3index.sampleCookieGet)
Mock.mock(/\/api\/sample\/empty/, 'get', __test__outputwithcontenttypeopenapi3index.sampleEmptyGet)
Mock.mock(/\/api\/sample\/form-data-array/, 'post', __test__outputwithcontenttypeopenapi3index.sampleFormDataArrayPost)
Mock.mock(
  /\/api\/sample\/mixed-path-body\/.*/,
  'post',
  __test__outputwithcontenttypeopenapi3index.sampleMixedPathBodyIdPost
)
Mock.mock(
  /\/api\/sample\/output-array-primitive/,
  'get',
  __test__outputwithcontenttypeopenapi3index.sampleOutputArrayPrimitiveGet
)
Mock.mock(/\/api\/sample\/output-boolean/, 'get', __test__outputwithcontenttypeopenapi3index.sampleOutputBooleanGet)
Mock.mock(/\/api\/sample\/output-empty/, 'get', __test__outputwithcontenttypeopenapi3index.sampleOutputEmptyGet)
Mock.mock(/\/api\/sample\/output-int64/, 'get', __test__outputwithcontenttypeopenapi3index.sampleOutputInt64Get)
Mock.mock(/\/api\/sample\/output-number/, 'get', __test__outputwithcontenttypeopenapi3index.sampleOutputNumberGet)
Mock.mock(/\/api\/sample\/output-string/, 'get', __test__outputwithcontenttypeopenapi3index.sampleOutputStringGet)
Mock.mock(/\/api\/sample\/primitive-params/, 'get', __test__outputwithcontenttypeopenapi3index.samplePrimitiveParamsGet)
Mock.mock(/\/api\/sample\/query-body/, 'post', __test__outputwithcontenttypeopenapi3index.sampleQueryBodyPost)
Mock.mock(/\/api\/sms\/create\/.*/, 'get', __test__outputwithcontenttypeopenapi3index.smsCreateVerificationEnumGet)
Mock.mock(
  /\/api\/test\/recommendBusinessTest/,
  'post',
  __test__outputwithcontenttypeopenapi3index.testRecommendBusinessTestPost
)
Mock.mock(/\/api\/todo\/event\/list/, 'get', __test__outputwithcontenttypeopenapi3index.todoEventListGet)
Mock.mock(/\/api\/user\/list/, 'get', __test__outputwithcontenttypeopenapi3index.userListGet)
Mock.mock(
  /\/emo-center\/api\/enterprise\/list/,
  'get',
  __test__outputnoconfigswagger2index.emoCenterApiEnterpriseListGet
)
Mock.mock(
  /\/emo-center\/api\/v1\/tasty\/work-history\/.*/,
  'delete',
  __test__outputnoconfigswagger2index.emoCenterApiV1TastyWorkHistoryIdDelete
)
Mock.mock(/\/api\/emo-center\/auth\/execute/, 'put', __test__outputnoconfigswagger2index.emoCenterAuthExecutePut)
Mock.mock(/\/api\/emo-center\/effective\/dept/, 'get', __test__outputnoconfigswagger2index.emoCenterEffectiveDeptGet)
Mock.mock(/\/api\/happyPlan\/addCustomer/, 'get', __test__outputnoconfigswagger2index.happyPlanAddCustomerGet)
Mock.mock(
  /\/api\/import\/business-configs\/.*/,
  'get',
  __test__outputnoconfigswagger2index.importBusinessConfigsBusinessKeyGet
)
Mock.mock(
  /\/api\/import\/business-configs\/.*/,
  'put',
  __test__outputnoconfigswagger2index.importBusinessConfigsBusinessKeyPut
)
Mock.mock(/\/api\/mobile\/person\/resume\//, 'get', __test__outputnoconfigswagger2index.mobilePersonResumeGet)
Mock.mock(/\/api\/sample\/all-path\/.*\/.*/, 'get', __test__outputnoconfigswagger2index.sampleAllPathTenantIdUserIdGet)
Mock.mock(/\/api\/sample\/body-array/, 'post', __test__outputnoconfigswagger2index.sampleBodyArrayPost)
Mock.mock(/\/api\/sample\/body-object/, 'post', __test__outputnoconfigswagger2index.sampleBodyObjectPost)
Mock.mock(/\/api\/sample\/content-type/, 'post', __test__outputnoconfigswagger2index.sampleContentTypePost)
Mock.mock(/\/api\/sample\/empty/, 'get', __test__outputnoconfigswagger2index.sampleEmptyGet)
Mock.mock(/\/api\/sample\/form-data-array/, 'post', __test__outputnoconfigswagger2index.sampleFormDataArrayPost)
Mock.mock(/\/api\/sample\/mixed-path-body\/.*/, 'post', __test__outputnoconfigswagger2index.sampleMixedPathBodyIdPost)
Mock.mock(
  /\/api\/sample\/output-array-primitive/,
  'get',
  __test__outputnoconfigswagger2index.sampleOutputArrayPrimitiveGet
)
Mock.mock(/\/api\/sample\/output-boolean/, 'get', __test__outputnoconfigswagger2index.sampleOutputBooleanGet)
Mock.mock(/\/api\/sample\/output-empty/, 'get', __test__outputnoconfigswagger2index.sampleOutputEmptyGet)
Mock.mock(/\/api\/sample\/output-int64/, 'get', __test__outputnoconfigswagger2index.sampleOutputInt64Get)
Mock.mock(/\/api\/sample\/output-number/, 'get', __test__outputnoconfigswagger2index.sampleOutputNumberGet)
Mock.mock(/\/api\/sample\/output-string/, 'get', __test__outputnoconfigswagger2index.sampleOutputStringGet)
Mock.mock(/\/api\/sample\/primitive-params/, 'get', __test__outputnoconfigswagger2index.samplePrimitiveParamsGet)
Mock.mock(/\/api\/sample\/query-body/, 'post', __test__outputnoconfigswagger2index.sampleQueryBodyPost)
Mock.mock(/\/api\/sample\/all-path\/.*\/.*/, 'get', __test__outputnoconfigopenapi3index.sampleAllPathTenantIdUserIdGet)
Mock.mock(/\/api\/sample\/body-array/, 'post', __test__outputnoconfigopenapi3index.sampleBodyArrayPost)
Mock.mock(/\/api\/sample\/body-object/, 'post', __test__outputnoconfigopenapi3index.sampleBodyObjectPost)
Mock.mock(/\/api\/sample\/content-type/, 'post', __test__outputnoconfigopenapi3index.sampleContentTypePost)
Mock.mock(/\/api\/sample\/cookie/, 'get', __test__outputnoconfigopenapi3index.sampleCookieGet)
Mock.mock(/\/api\/sample\/empty/, 'get', __test__outputnoconfigopenapi3index.sampleEmptyGet)
Mock.mock(/\/api\/sample\/form-data-array/, 'post', __test__outputnoconfigopenapi3index.sampleFormDataArrayPost)
Mock.mock(/\/api\/sample\/mixed-path-body\/.*/, 'post', __test__outputnoconfigopenapi3index.sampleMixedPathBodyIdPost)
Mock.mock(
  /\/api\/sample\/output-array-primitive/,
  'get',
  __test__outputnoconfigopenapi3index.sampleOutputArrayPrimitiveGet
)
Mock.mock(/\/api\/sample\/output-boolean/, 'get', __test__outputnoconfigopenapi3index.sampleOutputBooleanGet)
Mock.mock(/\/api\/sample\/output-empty/, 'get', __test__outputnoconfigopenapi3index.sampleOutputEmptyGet)
Mock.mock(/\/api\/sample\/output-int64/, 'get', __test__outputnoconfigopenapi3index.sampleOutputInt64Get)
Mock.mock(/\/api\/sample\/output-number/, 'get', __test__outputnoconfigopenapi3index.sampleOutputNumberGet)
Mock.mock(/\/api\/sample\/output-string/, 'get', __test__outputnoconfigopenapi3index.sampleOutputStringGet)
Mock.mock(/\/api\/sample\/primitive-params/, 'get', __test__outputnoconfigopenapi3index.samplePrimitiveParamsGet)
Mock.mock(/\/api\/sample\/query-body/, 'post', __test__outputnoconfigopenapi3index.sampleQueryBodyPost)
Mock.mock(/\/api\/sms\/create\/.*/, 'get', __test__outputnoconfigopenapi3index.smsCreateVerificationEnumGet)
Mock.mock(
  /\/api\/test\/recommendBusinessTest/,
  'post',
  __test__outputnoconfigopenapi3index.testRecommendBusinessTestPost
)
Mock.mock(/\/api\/todo\/event\/list/, 'get', __test__outputnoconfigopenapi3index.todoEventListGet)
Mock.mock(/\/api\/user\/list/, 'get', __test__outputnoconfigopenapi3index.userListGet)
Mock.mock(
  /\/emo-center\/api\/enterprise\/list/,
  'get',
  __test__outputnoconfigwithcontenttypeswagger2index.emoCenterApiEnterpriseListGet
)
Mock.mock(
  /\/emo-center\/api\/v1\/tasty\/work-history\/.*/,
  'delete',
  __test__outputnoconfigwithcontenttypeswagger2index.emoCenterApiV1TastyWorkHistoryIdDelete
)
Mock.mock(
  /\/api\/emo-center\/auth\/execute/,
  'put',
  __test__outputnoconfigwithcontenttypeswagger2index.emoCenterAuthExecutePut
)
Mock.mock(
  /\/api\/emo-center\/effective\/dept/,
  'get',
  __test__outputnoconfigwithcontenttypeswagger2index.emoCenterEffectiveDeptGet
)
Mock.mock(
  /\/api\/happyPlan\/addCustomer/,
  'get',
  __test__outputnoconfigwithcontenttypeswagger2index.happyPlanAddCustomerGet
)
Mock.mock(
  /\/api\/import\/business-configs\/.*/,
  'get',
  __test__outputnoconfigwithcontenttypeswagger2index.importBusinessConfigsBusinessKeyGet
)
Mock.mock(
  /\/api\/import\/business-configs\/.*/,
  'put',
  __test__outputnoconfigwithcontenttypeswagger2index.importBusinessConfigsBusinessKeyPut
)
Mock.mock(
  /\/api\/mobile\/person\/resume\//,
  'get',
  __test__outputnoconfigwithcontenttypeswagger2index.mobilePersonResumeGet
)
Mock.mock(
  /\/api\/sample\/all-path\/.*\/.*/,
  'get',
  __test__outputnoconfigwithcontenttypeswagger2index.sampleAllPathTenantIdUserIdGet
)
Mock.mock(/\/api\/sample\/body-array/, 'post', __test__outputnoconfigwithcontenttypeswagger2index.sampleBodyArrayPost)
Mock.mock(/\/api\/sample\/body-object/, 'post', __test__outputnoconfigwithcontenttypeswagger2index.sampleBodyObjectPost)
Mock.mock(
  /\/api\/sample\/content-type/,
  'post',
  __test__outputnoconfigwithcontenttypeswagger2index.sampleContentTypePost
)
Mock.mock(/\/api\/sample\/empty/, 'get', __test__outputnoconfigwithcontenttypeswagger2index.sampleEmptyGet)
Mock.mock(
  /\/api\/sample\/form-data-array/,
  'post',
  __test__outputnoconfigwithcontenttypeswagger2index.sampleFormDataArrayPost
)
Mock.mock(
  /\/api\/sample\/mixed-path-body\/.*/,
  'post',
  __test__outputnoconfigwithcontenttypeswagger2index.sampleMixedPathBodyIdPost
)
Mock.mock(
  /\/api\/sample\/output-array-primitive/,
  'get',
  __test__outputnoconfigwithcontenttypeswagger2index.sampleOutputArrayPrimitiveGet
)
Mock.mock(
  /\/api\/sample\/output-boolean/,
  'get',
  __test__outputnoconfigwithcontenttypeswagger2index.sampleOutputBooleanGet
)
Mock.mock(/\/api\/sample\/output-empty/, 'get', __test__outputnoconfigwithcontenttypeswagger2index.sampleOutputEmptyGet)
Mock.mock(/\/api\/sample\/output-int64/, 'get', __test__outputnoconfigwithcontenttypeswagger2index.sampleOutputInt64Get)
Mock.mock(
  /\/api\/sample\/output-number/,
  'get',
  __test__outputnoconfigwithcontenttypeswagger2index.sampleOutputNumberGet
)
Mock.mock(
  /\/api\/sample\/output-string/,
  'get',
  __test__outputnoconfigwithcontenttypeswagger2index.sampleOutputStringGet
)
Mock.mock(
  /\/api\/sample\/primitive-params/,
  'get',
  __test__outputnoconfigwithcontenttypeswagger2index.samplePrimitiveParamsGet
)
Mock.mock(/\/api\/sample\/query-body/, 'post', __test__outputnoconfigwithcontenttypeswagger2index.sampleQueryBodyPost)
Mock.mock(
  /\/api\/sample\/all-path\/.*\/.*/,
  'get',
  __test__outputnoconfigwithcontenttypeopenapi3index.sampleAllPathTenantIdUserIdGet
)
Mock.mock(/\/api\/sample\/body-array/, 'post', __test__outputnoconfigwithcontenttypeopenapi3index.sampleBodyArrayPost)
Mock.mock(/\/api\/sample\/body-object/, 'post', __test__outputnoconfigwithcontenttypeopenapi3index.sampleBodyObjectPost)
Mock.mock(
  /\/api\/sample\/content-type/,
  'post',
  __test__outputnoconfigwithcontenttypeopenapi3index.sampleContentTypePost
)
Mock.mock(/\/api\/sample\/cookie/, 'get', __test__outputnoconfigwithcontenttypeopenapi3index.sampleCookieGet)
Mock.mock(/\/api\/sample\/empty/, 'get', __test__outputnoconfigwithcontenttypeopenapi3index.sampleEmptyGet)
Mock.mock(
  /\/api\/sample\/form-data-array/,
  'post',
  __test__outputnoconfigwithcontenttypeopenapi3index.sampleFormDataArrayPost
)
Mock.mock(
  /\/api\/sample\/mixed-path-body\/.*/,
  'post',
  __test__outputnoconfigwithcontenttypeopenapi3index.sampleMixedPathBodyIdPost
)
Mock.mock(
  /\/api\/sample\/output-array-primitive/,
  'get',
  __test__outputnoconfigwithcontenttypeopenapi3index.sampleOutputArrayPrimitiveGet
)
Mock.mock(
  /\/api\/sample\/output-boolean/,
  'get',
  __test__outputnoconfigwithcontenttypeopenapi3index.sampleOutputBooleanGet
)
Mock.mock(/\/api\/sample\/output-empty/, 'get', __test__outputnoconfigwithcontenttypeopenapi3index.sampleOutputEmptyGet)
Mock.mock(/\/api\/sample\/output-int64/, 'get', __test__outputnoconfigwithcontenttypeopenapi3index.sampleOutputInt64Get)
Mock.mock(
  /\/api\/sample\/output-number/,
  'get',
  __test__outputnoconfigwithcontenttypeopenapi3index.sampleOutputNumberGet
)
Mock.mock(
  /\/api\/sample\/output-string/,
  'get',
  __test__outputnoconfigwithcontenttypeopenapi3index.sampleOutputStringGet
)
Mock.mock(
  /\/api\/sample\/primitive-params/,
  'get',
  __test__outputnoconfigwithcontenttypeopenapi3index.samplePrimitiveParamsGet
)
Mock.mock(/\/api\/sample\/query-body/, 'post', __test__outputnoconfigwithcontenttypeopenapi3index.sampleQueryBodyPost)
Mock.mock(
  /\/api\/sms\/create\/.*/,
  'get',
  __test__outputnoconfigwithcontenttypeopenapi3index.smsCreateVerificationEnumGet
)
Mock.mock(
  /\/api\/test\/recommendBusinessTest/,
  'post',
  __test__outputnoconfigwithcontenttypeopenapi3index.testRecommendBusinessTestPost
)
Mock.mock(/\/api\/todo\/event\/list/, 'get', __test__outputnoconfigwithcontenttypeopenapi3index.todoEventListGet)
Mock.mock(/\/api\/user\/list/, 'get', __test__outputnoconfigwithcontenttypeopenapi3index.userListGet)
Mock.mock(
  /\/emo-center\/api\/enterprise\/list/,
  'get',
  __test__outputcustomclientswagger2index.emoCenterApiEnterpriseListGet
)
Mock.mock(
  /\/emo-center\/api\/v1\/tasty\/work-history\/.*/,
  'delete',
  __test__outputcustomclientswagger2index.emoCenterApiV1TastyWorkHistoryIdDelete
)
Mock.mock(/\/api\/emo-center\/auth\/execute/, 'put', __test__outputcustomclientswagger2index.emoCenterAuthExecutePut)
Mock.mock(
  /\/api\/emo-center\/effective\/dept/,
  'get',
  __test__outputcustomclientswagger2index.emoCenterEffectiveDeptGet
)
Mock.mock(/\/api\/happyPlan\/addCustomer/, 'get', __test__outputcustomclientswagger2index.happyPlanAddCustomerGet)
Mock.mock(
  /\/api\/import\/business-configs\/.*/,
  'get',
  __test__outputcustomclientswagger2index.importBusinessConfigsBusinessKeyGet
)
Mock.mock(
  /\/api\/import\/business-configs\/.*/,
  'put',
  __test__outputcustomclientswagger2index.importBusinessConfigsBusinessKeyPut
)
Mock.mock(/\/api\/mobile\/person\/resume\//, 'get', __test__outputcustomclientswagger2index.mobilePersonResumeGet)
Mock.mock(
  /\/api\/sample\/all-path\/.*\/.*/,
  'get',
  __test__outputcustomclientswagger2index.sampleAllPathTenantIdUserIdGet
)
Mock.mock(/\/api\/sample\/body-array/, 'post', __test__outputcustomclientswagger2index.sampleBodyArrayPost)
Mock.mock(/\/api\/sample\/body-object/, 'post', __test__outputcustomclientswagger2index.sampleBodyObjectPost)
Mock.mock(/\/api\/sample\/content-type/, 'post', __test__outputcustomclientswagger2index.sampleContentTypePost)
Mock.mock(/\/api\/sample\/empty/, 'get', __test__outputcustomclientswagger2index.sampleEmptyGet)
Mock.mock(/\/api\/sample\/form-data-array/, 'post', __test__outputcustomclientswagger2index.sampleFormDataArrayPost)
Mock.mock(
  /\/api\/sample\/mixed-path-body\/.*/,
  'post',
  __test__outputcustomclientswagger2index.sampleMixedPathBodyIdPost
)
Mock.mock(
  /\/api\/sample\/output-array-primitive/,
  'get',
  __test__outputcustomclientswagger2index.sampleOutputArrayPrimitiveGet
)
Mock.mock(/\/api\/sample\/output-boolean/, 'get', __test__outputcustomclientswagger2index.sampleOutputBooleanGet)
Mock.mock(/\/api\/sample\/output-empty/, 'get', __test__outputcustomclientswagger2index.sampleOutputEmptyGet)
Mock.mock(/\/api\/sample\/output-int64/, 'get', __test__outputcustomclientswagger2index.sampleOutputInt64Get)
Mock.mock(/\/api\/sample\/output-number/, 'get', __test__outputcustomclientswagger2index.sampleOutputNumberGet)
Mock.mock(/\/api\/sample\/output-string/, 'get', __test__outputcustomclientswagger2index.sampleOutputStringGet)
Mock.mock(/\/api\/sample\/primitive-params/, 'get', __test__outputcustomclientswagger2index.samplePrimitiveParamsGet)
Mock.mock(/\/api\/sample\/query-body/, 'post', __test__outputcustomclientswagger2index.sampleQueryBodyPost)
Mock.mock(
  /\/api\/sample\/all-path\/.*\/.*/,
  'get',
  __test__outputcustomclientopenapi3index.sampleAllPathTenantIdUserIdGet
)
Mock.mock(/\/api\/sample\/body-array/, 'post', __test__outputcustomclientopenapi3index.sampleBodyArrayPost)
Mock.mock(/\/api\/sample\/body-object/, 'post', __test__outputcustomclientopenapi3index.sampleBodyObjectPost)
Mock.mock(/\/api\/sample\/content-type/, 'post', __test__outputcustomclientopenapi3index.sampleContentTypePost)
Mock.mock(/\/api\/sample\/cookie/, 'get', __test__outputcustomclientopenapi3index.sampleCookieGet)
Mock.mock(/\/api\/sample\/empty/, 'get', __test__outputcustomclientopenapi3index.sampleEmptyGet)
Mock.mock(/\/api\/sample\/form-data-array/, 'post', __test__outputcustomclientopenapi3index.sampleFormDataArrayPost)
Mock.mock(
  /\/api\/sample\/mixed-path-body\/.*/,
  'post',
  __test__outputcustomclientopenapi3index.sampleMixedPathBodyIdPost
)
Mock.mock(
  /\/api\/sample\/output-array-primitive/,
  'get',
  __test__outputcustomclientopenapi3index.sampleOutputArrayPrimitiveGet
)
Mock.mock(/\/api\/sample\/output-boolean/, 'get', __test__outputcustomclientopenapi3index.sampleOutputBooleanGet)
Mock.mock(/\/api\/sample\/output-empty/, 'get', __test__outputcustomclientopenapi3index.sampleOutputEmptyGet)
Mock.mock(/\/api\/sample\/output-int64/, 'get', __test__outputcustomclientopenapi3index.sampleOutputInt64Get)
Mock.mock(/\/api\/sample\/output-number/, 'get', __test__outputcustomclientopenapi3index.sampleOutputNumberGet)
Mock.mock(/\/api\/sample\/output-string/, 'get', __test__outputcustomclientopenapi3index.sampleOutputStringGet)
Mock.mock(/\/api\/sample\/primitive-params/, 'get', __test__outputcustomclientopenapi3index.samplePrimitiveParamsGet)
Mock.mock(/\/api\/sample\/query-body/, 'post', __test__outputcustomclientopenapi3index.sampleQueryBodyPost)
Mock.mock(/\/api\/sms\/create\/.*/, 'get', __test__outputcustomclientopenapi3index.smsCreateVerificationEnumGet)
Mock.mock(
  /\/api\/test\/recommendBusinessTest/,
  'post',
  __test__outputcustomclientopenapi3index.testRecommendBusinessTestPost
)
Mock.mock(/\/api\/todo\/event\/list/, 'get', __test__outputcustomclientopenapi3index.todoEventListGet)
Mock.mock(/\/api\/user\/list/, 'get', __test__outputcustomclientopenapi3index.userListGet)
Mock.mock(
  /\/emo-center\/api\/enterprise\/list/,
  'get',
  __test__outputcustomapibodyswagger2index.emoCenterApiEnterpriseListGet
)
Mock.mock(
  /\/emo-center\/api\/v1\/tasty\/work-history\/.*/,
  'delete',
  __test__outputcustomapibodyswagger2index.emoCenterApiV1TastyWorkHistoryIdDelete
)
Mock.mock(/\/api\/emo-center\/auth\/execute/, 'put', __test__outputcustomapibodyswagger2index.emoCenterAuthExecutePut)
Mock.mock(
  /\/api\/emo-center\/effective\/dept/,
  'get',
  __test__outputcustomapibodyswagger2index.emoCenterEffectiveDeptGet
)
Mock.mock(/\/api\/happyPlan\/addCustomer/, 'get', __test__outputcustomapibodyswagger2index.happyPlanAddCustomerGet)
Mock.mock(
  /\/api\/import\/business-configs\/.*/,
  'get',
  __test__outputcustomapibodyswagger2index.importBusinessConfigsBusinessKeyGet
)
Mock.mock(
  /\/api\/import\/business-configs\/.*/,
  'put',
  __test__outputcustomapibodyswagger2index.importBusinessConfigsBusinessKeyPut
)
Mock.mock(/\/api\/mobile\/person\/resume\//, 'get', __test__outputcustomapibodyswagger2index.mobilePersonResumeGet)
Mock.mock(
  /\/api\/sample\/all-path\/.*\/.*/,
  'get',
  __test__outputcustomapibodyswagger2index.sampleAllPathTenantIdUserIdGet
)
Mock.mock(/\/api\/sample\/body-array/, 'post', __test__outputcustomapibodyswagger2index.sampleBodyArrayPost)
Mock.mock(/\/api\/sample\/body-object/, 'post', __test__outputcustomapibodyswagger2index.sampleBodyObjectPost)
Mock.mock(/\/api\/sample\/content-type/, 'post', __test__outputcustomapibodyswagger2index.sampleContentTypePost)
Mock.mock(/\/api\/sample\/empty/, 'get', __test__outputcustomapibodyswagger2index.sampleEmptyGet)
Mock.mock(/\/api\/sample\/form-data-array/, 'post', __test__outputcustomapibodyswagger2index.sampleFormDataArrayPost)
Mock.mock(
  /\/api\/sample\/mixed-path-body\/.*/,
  'post',
  __test__outputcustomapibodyswagger2index.sampleMixedPathBodyIdPost
)
Mock.mock(
  /\/api\/sample\/output-array-primitive/,
  'get',
  __test__outputcustomapibodyswagger2index.sampleOutputArrayPrimitiveGet
)
Mock.mock(/\/api\/sample\/output-boolean/, 'get', __test__outputcustomapibodyswagger2index.sampleOutputBooleanGet)
Mock.mock(/\/api\/sample\/output-empty/, 'get', __test__outputcustomapibodyswagger2index.sampleOutputEmptyGet)
Mock.mock(/\/api\/sample\/output-int64/, 'get', __test__outputcustomapibodyswagger2index.sampleOutputInt64Get)
Mock.mock(/\/api\/sample\/output-number/, 'get', __test__outputcustomapibodyswagger2index.sampleOutputNumberGet)
Mock.mock(/\/api\/sample\/output-string/, 'get', __test__outputcustomapibodyswagger2index.sampleOutputStringGet)
Mock.mock(/\/api\/sample\/primitive-params/, 'get', __test__outputcustomapibodyswagger2index.samplePrimitiveParamsGet)
Mock.mock(/\/api\/sample\/query-body/, 'post', __test__outputcustomapibodyswagger2index.sampleQueryBodyPost)
Mock.mock(
  /\/api\/sample\/all-path\/.*\/.*/,
  'get',
  __test__outputcustomapibodyopenapi3index.sampleAllPathTenantIdUserIdGet
)
Mock.mock(/\/api\/sample\/body-array/, 'post', __test__outputcustomapibodyopenapi3index.sampleBodyArrayPost)
Mock.mock(/\/api\/sample\/body-object/, 'post', __test__outputcustomapibodyopenapi3index.sampleBodyObjectPost)
Mock.mock(/\/api\/sample\/content-type/, 'post', __test__outputcustomapibodyopenapi3index.sampleContentTypePost)
Mock.mock(/\/api\/sample\/cookie/, 'get', __test__outputcustomapibodyopenapi3index.sampleCookieGet)
Mock.mock(/\/api\/sample\/empty/, 'get', __test__outputcustomapibodyopenapi3index.sampleEmptyGet)
Mock.mock(/\/api\/sample\/form-data-array/, 'post', __test__outputcustomapibodyopenapi3index.sampleFormDataArrayPost)
Mock.mock(
  /\/api\/sample\/mixed-path-body\/.*/,
  'post',
  __test__outputcustomapibodyopenapi3index.sampleMixedPathBodyIdPost
)
Mock.mock(
  /\/api\/sample\/output-array-primitive/,
  'get',
  __test__outputcustomapibodyopenapi3index.sampleOutputArrayPrimitiveGet
)
Mock.mock(/\/api\/sample\/output-boolean/, 'get', __test__outputcustomapibodyopenapi3index.sampleOutputBooleanGet)
Mock.mock(/\/api\/sample\/output-empty/, 'get', __test__outputcustomapibodyopenapi3index.sampleOutputEmptyGet)
Mock.mock(/\/api\/sample\/output-int64/, 'get', __test__outputcustomapibodyopenapi3index.sampleOutputInt64Get)
Mock.mock(/\/api\/sample\/output-number/, 'get', __test__outputcustomapibodyopenapi3index.sampleOutputNumberGet)
Mock.mock(/\/api\/sample\/output-string/, 'get', __test__outputcustomapibodyopenapi3index.sampleOutputStringGet)
Mock.mock(/\/api\/sample\/primitive-params/, 'get', __test__outputcustomapibodyopenapi3index.samplePrimitiveParamsGet)
Mock.mock(/\/api\/sample\/query-body/, 'post', __test__outputcustomapibodyopenapi3index.sampleQueryBodyPost)
Mock.mock(/\/api\/sms\/create\/.*/, 'get', __test__outputcustomapibodyopenapi3index.smsCreateVerificationEnumGet)
Mock.mock(
  /\/api\/test\/recommendBusinessTest/,
  'post',
  __test__outputcustomapibodyopenapi3index.testRecommendBusinessTestPost
)
Mock.mock(/\/api\/todo\/event\/list/, 'get', __test__outputcustomapibodyopenapi3index.todoEventListGet)
Mock.mock(/\/api\/user\/list/, 'get', __test__outputcustomapibodyopenapi3index.userListGet)
