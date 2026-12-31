import Mock from 'better-mock'

Mock.setup({
  timeout: '200-500',
})

import * as __test__output1defaultswagger2sample from './__test__output1defaultswagger2/sample.js'
import * as __test__output1defaultswagger2happyPlan from './__test__output1defaultswagger2/happyPlan.js'
import * as __test__output1defaultswagger2mobile from './__test__output1defaultswagger2/mobile.js'
import * as __test__output1defaultswagger2emoCenter from './__test__output1defaultswagger2/emoCenter.js'
import * as __test__output1defaultswagger2import from './__test__output1defaultswagger2/import.js'
import * as __test__output1defaultswagger2users from './__test__output1defaultswagger2/users.js'
import * as __test__output1defaultopenapi3sample from './__test__output1defaultopenapi3/sample.js'
import * as __test__output1defaultopenapi3test from './__test__output1defaultopenapi3/test.js'
import * as __test__output1defaultopenapi3user from './__test__output1defaultopenapi3/user.js'
import * as __test__output1defaultopenapi3sms from './__test__output1defaultopenapi3/sms.js'
import * as __test__output1defaultopenapi3todo from './__test__output1defaultopenapi3/todo.js'
import * as __test__output1defaultopenapi3users from './__test__output1defaultopenapi3/users.js'
import * as __test__output2withcontenttypeswagger2index from './__test__output2withcontenttypeswagger2/index.js'
import * as __test__output2withcontenttypeopenapi3index from './__test__output2withcontenttypeopenapi3/index.js'
import * as __test__output3noconfigswagger2index from './__test__output3noconfigswagger2/index.js'
import * as __test__output3noconfigopenapi3index from './__test__output3noconfigopenapi3/index.js'
import * as __test__output4noconfigwithcontenttypeswagger2index from './__test__output4noconfigwithcontenttypeswagger2/index.js'
import * as __test__output4noconfigwithcontenttypeopenapi3index from './__test__output4noconfigwithcontenttypeopenapi3/index.js'
import * as __test__output5customapibodyswagger2index from './__test__output5customapibodyswagger2/index.js'
import * as __test__output5customapibodyopenapi3index from './__test__output5customapibodyopenapi3/index.js'
import * as __test__output6usefetchswagger2index from './__test__output6usefetchswagger2/index.js'
import * as __test__output6usefetchopenapi3index from './__test__output6usefetchopenapi3/index.js'
import * as __test__output7fulloptionsswagger2index from './__test__output7fulloptionsswagger2/index.js'
import * as __test__output7fulloptionsopenapi3index from './__test__output7fulloptionsopenapi3/index.js'
Mock.mock(/\/api\/sample\/all-path\/.*\/.*/, 'get', __test__output1defaultswagger2sample.sampleAllPathTenantIdUserIdGet)
Mock.mock(/\/api\/sample\/body-array/, 'post', __test__output1defaultswagger2sample.sampleBodyArrayPost)
Mock.mock(/\/api\/sample\/body-object/, 'post', __test__output1defaultswagger2sample.sampleBodyObjectPost)
Mock.mock(/\/api\/sample\/content-type/, 'post', __test__output1defaultswagger2sample.sampleContentTypePost)
Mock.mock(/\/api\/sample\/__empty-path__/, 'get', __test__output1defaultswagger2sample.sampleEmptyPathGet)
Mock.mock(/\/api\/sample\/form-data-array/, 'post', __test__output1defaultswagger2sample.sampleFormDataArrayPost)
Mock.mock(/\/api\/sample\/mixed-path-body\/.*/, 'post', __test__output1defaultswagger2sample.sampleMixedPathBodyIdPost)
Mock.mock(
  /\/api\/sample\/output-array-primitive/,
  'get',
  __test__output1defaultswagger2sample.sampleOutputArrayPrimitiveGet
)
Mock.mock(/\/api\/sample\/output-boolean/, 'get', __test__output1defaultswagger2sample.sampleOutputBooleanGet)
Mock.mock(/\/api\/sample\/output-empty/, 'get', __test__output1defaultswagger2sample.sampleOutputEmptyGet)
Mock.mock(/\/api\/sample\/output-int64/, 'get', __test__output1defaultswagger2sample.sampleOutputInt64Get)
Mock.mock(/\/api\/sample\/output-number/, 'get', __test__output1defaultswagger2sample.sampleOutputNumberGet)
Mock.mock(/\/api\/sample\/output-string/, 'get', __test__output1defaultswagger2sample.sampleOutputStringGet)
Mock.mock(/\/api\/sample\/path-body\/.*/, 'post', __test__output1defaultswagger2sample.samplePathBodyIdPost)
Mock.mock(/\/api\/sample\/primitive-params/, 'get', __test__output1defaultswagger2sample.samplePrimitiveParamsGet)
Mock.mock(/\/api\/sample\/query-body/, 'post', __test__output1defaultswagger2sample.sampleQueryBodyPost)
Mock.mock(/\/api\/sample\/special-comment/, 'get', __test__output1defaultswagger2sample.sampleSpecialCommentGet)
Mock.mock(/\/api\/happyPlan\/addCustomer/, 'get', __test__output1defaultswagger2happyPlan.happyPlanAddCustomerGet)
Mock.mock(/\/api\/mobile\/person\/resume\//, 'get', __test__output1defaultswagger2mobile.mobilePersonResumeGet)
Mock.mock(
  /\/emo-center\/api\/enterprise\/list/,
  'get',
  __test__output1defaultswagger2emoCenter.emoCenterApiEnterpriseListGet
)
Mock.mock(/\/api\/emo-center\/auth\/execute/, 'put', __test__output1defaultswagger2emoCenter.emoCenterAuthExecutePut)
Mock.mock(
  /\/emo-center\/api\/v1\/tasty\/work-history\/.*/,
  'delete',
  __test__output1defaultswagger2emoCenter.emoCenterApiV1TastyWorkHistoryIdDelete
)
Mock.mock(
  /\/api\/emo-center\/effective\/dept/,
  'get',
  __test__output1defaultswagger2emoCenter.emoCenterEffectiveDeptGet
)
Mock.mock(
  /\/api\/import\/business-configs\/.*/,
  'get',
  __test__output1defaultswagger2import.importBusinessConfigsBusinessKeyGet
)
Mock.mock(
  /\/api\/import\/business-configs\/.*/,
  'put',
  __test__output1defaultswagger2import.importBusinessConfigsBusinessKeyPut
)
Mock.mock(/\/api\/users\/.*/, 'get', __test__output1defaultswagger2users.usersIdGet)
Mock.mock(/\/api\/sample\/all-path\/.*\/.*/, 'get', __test__output1defaultopenapi3sample.sampleAllPathTenantIdUserIdGet)
Mock.mock(/\/api\/sample\/body-array/, 'post', __test__output1defaultopenapi3sample.sampleBodyArrayPost)
Mock.mock(/\/api\/sample\/body-object/, 'post', __test__output1defaultopenapi3sample.sampleBodyObjectPost)
Mock.mock(/\/api\/sample\/content-type/, 'post', __test__output1defaultopenapi3sample.sampleContentTypePost)
Mock.mock(/\/api\/sample\/cookie/, 'get', __test__output1defaultopenapi3sample.sampleCookieGet)
Mock.mock(/\/api\/sample\/__empty-path__/, 'get', __test__output1defaultopenapi3sample.sampleEmptyPathGet)
Mock.mock(/\/api\/sample\/form-data-array/, 'post', __test__output1defaultopenapi3sample.sampleFormDataArrayPost)
Mock.mock(/\/api\/sample\/mixed-path-body\/.*/, 'post', __test__output1defaultopenapi3sample.sampleMixedPathBodyIdPost)
Mock.mock(
  /\/api\/sample\/output-array-primitive/,
  'get',
  __test__output1defaultopenapi3sample.sampleOutputArrayPrimitiveGet
)
Mock.mock(/\/api\/sample\/output-boolean/, 'get', __test__output1defaultopenapi3sample.sampleOutputBooleanGet)
Mock.mock(/\/api\/sample\/output-empty/, 'get', __test__output1defaultopenapi3sample.sampleOutputEmptyGet)
Mock.mock(/\/api\/sample\/output-int64/, 'get', __test__output1defaultopenapi3sample.sampleOutputInt64Get)
Mock.mock(/\/api\/sample\/output-number/, 'get', __test__output1defaultopenapi3sample.sampleOutputNumberGet)
Mock.mock(/\/api\/sample\/output-string/, 'get', __test__output1defaultopenapi3sample.sampleOutputStringGet)
Mock.mock(/\/api\/sample\/path-body\/.*/, 'post', __test__output1defaultopenapi3sample.samplePathBodyIdPost)
Mock.mock(/\/api\/sample\/primitive-params/, 'get', __test__output1defaultopenapi3sample.samplePrimitiveParamsGet)
Mock.mock(/\/api\/sample\/query-body/, 'post', __test__output1defaultopenapi3sample.sampleQueryBodyPost)
Mock.mock(/\/api\/sample\/special-comment/, 'get', __test__output1defaultopenapi3sample.sampleSpecialCommentGet)
Mock.mock(
  /\/api\/test\/recommendBusinessTest/,
  'post',
  __test__output1defaultopenapi3test.testRecommendBusinessTestPost
)
Mock.mock(/\/api\/user\/list/, 'get', __test__output1defaultopenapi3user.userListGet)
Mock.mock(/\/api\/sms\/create\/.*/, 'get', __test__output1defaultopenapi3sms.smsCreateVerificationEnumGet)
Mock.mock(/\/api\/todo\/event\/list/, 'get', __test__output1defaultopenapi3todo.todoEventListGet)
Mock.mock(/\/api\/users\/.*/, 'get', __test__output1defaultopenapi3users.usersIdGet)
Mock.mock(
  /\/emo-center\/api\/enterprise\/list/,
  'get',
  __test__output2withcontenttypeswagger2index.emoCenterApiEnterpriseListGet
)
Mock.mock(
  /\/emo-center\/api\/v1\/tasty\/work-history\/.*/,
  'delete',
  __test__output2withcontenttypeswagger2index.emoCenterApiV1TastyWorkHistoryIdDelete
)
Mock.mock(
  /\/api\/emo-center\/auth\/execute/,
  'put',
  __test__output2withcontenttypeswagger2index.emoCenterAuthExecutePut
)
Mock.mock(
  /\/api\/emo-center\/effective\/dept/,
  'get',
  __test__output2withcontenttypeswagger2index.emoCenterEffectiveDeptGet
)
Mock.mock(/\/api\/happyPlan\/addCustomer/, 'get', __test__output2withcontenttypeswagger2index.happyPlanAddCustomerGet)
Mock.mock(
  /\/api\/import\/business-configs\/.*/,
  'get',
  __test__output2withcontenttypeswagger2index.importBusinessConfigsBusinessKeyGet
)
Mock.mock(
  /\/api\/import\/business-configs\/.*/,
  'put',
  __test__output2withcontenttypeswagger2index.importBusinessConfigsBusinessKeyPut
)
Mock.mock(/\/api\/mobile\/person\/resume\//, 'get', __test__output2withcontenttypeswagger2index.mobilePersonResumeGet)
Mock.mock(
  /\/api\/sample\/all-path\/.*\/.*/,
  'get',
  __test__output2withcontenttypeswagger2index.sampleAllPathTenantIdUserIdGet
)
Mock.mock(/\/api\/sample\/body-array/, 'post', __test__output2withcontenttypeswagger2index.sampleBodyArrayPost)
Mock.mock(/\/api\/sample\/body-object/, 'post', __test__output2withcontenttypeswagger2index.sampleBodyObjectPost)
Mock.mock(/\/api\/sample\/content-type/, 'post', __test__output2withcontenttypeswagger2index.sampleContentTypePost)
Mock.mock(/\/api\/sample\/__empty-path__/, 'get', __test__output2withcontenttypeswagger2index.sampleEmptyPathGet)
Mock.mock(/\/api\/sample\/form-data-array/, 'post', __test__output2withcontenttypeswagger2index.sampleFormDataArrayPost)
Mock.mock(
  /\/api\/sample\/mixed-path-body\/.*/,
  'post',
  __test__output2withcontenttypeswagger2index.sampleMixedPathBodyIdPost
)
Mock.mock(
  /\/api\/sample\/output-array-primitive/,
  'get',
  __test__output2withcontenttypeswagger2index.sampleOutputArrayPrimitiveGet
)
Mock.mock(/\/api\/sample\/output-boolean/, 'get', __test__output2withcontenttypeswagger2index.sampleOutputBooleanGet)
Mock.mock(/\/api\/sample\/output-empty/, 'get', __test__output2withcontenttypeswagger2index.sampleOutputEmptyGet)
Mock.mock(/\/api\/sample\/output-int64/, 'get', __test__output2withcontenttypeswagger2index.sampleOutputInt64Get)
Mock.mock(/\/api\/sample\/output-number/, 'get', __test__output2withcontenttypeswagger2index.sampleOutputNumberGet)
Mock.mock(/\/api\/sample\/output-string/, 'get', __test__output2withcontenttypeswagger2index.sampleOutputStringGet)
Mock.mock(/\/api\/sample\/path-body\/.*/, 'post', __test__output2withcontenttypeswagger2index.samplePathBodyIdPost)
Mock.mock(
  /\/api\/sample\/primitive-params/,
  'get',
  __test__output2withcontenttypeswagger2index.samplePrimitiveParamsGet
)
Mock.mock(/\/api\/sample\/query-body/, 'post', __test__output2withcontenttypeswagger2index.sampleQueryBodyPost)
Mock.mock(/\/api\/sample\/special-comment/, 'get', __test__output2withcontenttypeswagger2index.sampleSpecialCommentGet)
Mock.mock(/\/api\/users\/.*/, 'get', __test__output2withcontenttypeswagger2index.usersIdGet)
Mock.mock(
  /\/api\/sample\/all-path\/.*\/.*/,
  'get',
  __test__output2withcontenttypeopenapi3index.sampleAllPathTenantIdUserIdGet
)
Mock.mock(/\/api\/sample\/body-array/, 'post', __test__output2withcontenttypeopenapi3index.sampleBodyArrayPost)
Mock.mock(/\/api\/sample\/body-object/, 'post', __test__output2withcontenttypeopenapi3index.sampleBodyObjectPost)
Mock.mock(/\/api\/sample\/content-type/, 'post', __test__output2withcontenttypeopenapi3index.sampleContentTypePost)
Mock.mock(/\/api\/sample\/cookie/, 'get', __test__output2withcontenttypeopenapi3index.sampleCookieGet)
Mock.mock(/\/api\/sample\/__empty-path__/, 'get', __test__output2withcontenttypeopenapi3index.sampleEmptyPathGet)
Mock.mock(/\/api\/sample\/form-data-array/, 'post', __test__output2withcontenttypeopenapi3index.sampleFormDataArrayPost)
Mock.mock(
  /\/api\/sample\/mixed-path-body\/.*/,
  'post',
  __test__output2withcontenttypeopenapi3index.sampleMixedPathBodyIdPost
)
Mock.mock(
  /\/api\/sample\/output-array-primitive/,
  'get',
  __test__output2withcontenttypeopenapi3index.sampleOutputArrayPrimitiveGet
)
Mock.mock(/\/api\/sample\/output-boolean/, 'get', __test__output2withcontenttypeopenapi3index.sampleOutputBooleanGet)
Mock.mock(/\/api\/sample\/output-empty/, 'get', __test__output2withcontenttypeopenapi3index.sampleOutputEmptyGet)
Mock.mock(/\/api\/sample\/output-int64/, 'get', __test__output2withcontenttypeopenapi3index.sampleOutputInt64Get)
Mock.mock(/\/api\/sample\/output-number/, 'get', __test__output2withcontenttypeopenapi3index.sampleOutputNumberGet)
Mock.mock(/\/api\/sample\/output-string/, 'get', __test__output2withcontenttypeopenapi3index.sampleOutputStringGet)
Mock.mock(/\/api\/sample\/path-body\/.*/, 'post', __test__output2withcontenttypeopenapi3index.samplePathBodyIdPost)
Mock.mock(
  /\/api\/sample\/primitive-params/,
  'get',
  __test__output2withcontenttypeopenapi3index.samplePrimitiveParamsGet
)
Mock.mock(/\/api\/sample\/query-body/, 'post', __test__output2withcontenttypeopenapi3index.sampleQueryBodyPost)
Mock.mock(/\/api\/sample\/special-comment/, 'get', __test__output2withcontenttypeopenapi3index.sampleSpecialCommentGet)
Mock.mock(/\/api\/sms\/create\/.*/, 'get', __test__output2withcontenttypeopenapi3index.smsCreateVerificationEnumGet)
Mock.mock(
  /\/api\/test\/recommendBusinessTest/,
  'post',
  __test__output2withcontenttypeopenapi3index.testRecommendBusinessTestPost
)
Mock.mock(/\/api\/todo\/event\/list/, 'get', __test__output2withcontenttypeopenapi3index.todoEventListGet)
Mock.mock(/\/api\/user\/list/, 'get', __test__output2withcontenttypeopenapi3index.userListGet)
Mock.mock(/\/api\/users\/.*/, 'get', __test__output2withcontenttypeopenapi3index.usersIdGet)
Mock.mock(
  /\/emo-center\/api\/enterprise\/list/,
  'get',
  __test__output3noconfigswagger2index.emoCenterApiEnterpriseListGet
)
Mock.mock(
  /\/emo-center\/api\/v1\/tasty\/work-history\/.*/,
  'delete',
  __test__output3noconfigswagger2index.emoCenterApiV1TastyWorkHistoryIdDelete
)
Mock.mock(/\/api\/emo-center\/auth\/execute/, 'put', __test__output3noconfigswagger2index.emoCenterAuthExecutePut)
Mock.mock(/\/api\/emo-center\/effective\/dept/, 'get', __test__output3noconfigswagger2index.emoCenterEffectiveDeptGet)
Mock.mock(/\/api\/happyPlan\/addCustomer/, 'get', __test__output3noconfigswagger2index.happyPlanAddCustomerGet)
Mock.mock(
  /\/api\/import\/business-configs\/.*/,
  'get',
  __test__output3noconfigswagger2index.importBusinessConfigsBusinessKeyGet
)
Mock.mock(
  /\/api\/import\/business-configs\/.*/,
  'put',
  __test__output3noconfigswagger2index.importBusinessConfigsBusinessKeyPut
)
Mock.mock(/\/api\/mobile\/person\/resume\//, 'get', __test__output3noconfigswagger2index.mobilePersonResumeGet)
Mock.mock(/\/api\/sample\/all-path\/.*\/.*/, 'get', __test__output3noconfigswagger2index.sampleAllPathTenantIdUserIdGet)
Mock.mock(/\/api\/sample\/body-array/, 'post', __test__output3noconfigswagger2index.sampleBodyArrayPost)
Mock.mock(/\/api\/sample\/body-object/, 'post', __test__output3noconfigswagger2index.sampleBodyObjectPost)
Mock.mock(/\/api\/sample\/content-type/, 'post', __test__output3noconfigswagger2index.sampleContentTypePost)
Mock.mock(/\/api\/sample\/__empty-path__/, 'get', __test__output3noconfigswagger2index.sampleEmptyPathGet)
Mock.mock(/\/api\/sample\/form-data-array/, 'post', __test__output3noconfigswagger2index.sampleFormDataArrayPost)
Mock.mock(/\/api\/sample\/mixed-path-body\/.*/, 'post', __test__output3noconfigswagger2index.sampleMixedPathBodyIdPost)
Mock.mock(
  /\/api\/sample\/output-array-primitive/,
  'get',
  __test__output3noconfigswagger2index.sampleOutputArrayPrimitiveGet
)
Mock.mock(/\/api\/sample\/output-boolean/, 'get', __test__output3noconfigswagger2index.sampleOutputBooleanGet)
Mock.mock(/\/api\/sample\/output-empty/, 'get', __test__output3noconfigswagger2index.sampleOutputEmptyGet)
Mock.mock(/\/api\/sample\/output-int64/, 'get', __test__output3noconfigswagger2index.sampleOutputInt64Get)
Mock.mock(/\/api\/sample\/output-number/, 'get', __test__output3noconfigswagger2index.sampleOutputNumberGet)
Mock.mock(/\/api\/sample\/output-string/, 'get', __test__output3noconfigswagger2index.sampleOutputStringGet)
Mock.mock(/\/api\/sample\/path-body\/.*/, 'post', __test__output3noconfigswagger2index.samplePathBodyIdPost)
Mock.mock(/\/api\/sample\/primitive-params/, 'get', __test__output3noconfigswagger2index.samplePrimitiveParamsGet)
Mock.mock(/\/api\/sample\/query-body/, 'post', __test__output3noconfigswagger2index.sampleQueryBodyPost)
Mock.mock(/\/api\/sample\/special-comment/, 'get', __test__output3noconfigswagger2index.sampleSpecialCommentGet)
Mock.mock(/\/api\/users\/.*/, 'get', __test__output3noconfigswagger2index.usersIdGet)
Mock.mock(/\/api\/sample\/all-path\/.*\/.*/, 'get', __test__output3noconfigopenapi3index.sampleAllPathTenantIdUserIdGet)
Mock.mock(/\/api\/sample\/body-array/, 'post', __test__output3noconfigopenapi3index.sampleBodyArrayPost)
Mock.mock(/\/api\/sample\/body-object/, 'post', __test__output3noconfigopenapi3index.sampleBodyObjectPost)
Mock.mock(/\/api\/sample\/content-type/, 'post', __test__output3noconfigopenapi3index.sampleContentTypePost)
Mock.mock(/\/api\/sample\/cookie/, 'get', __test__output3noconfigopenapi3index.sampleCookieGet)
Mock.mock(/\/api\/sample\/__empty-path__/, 'get', __test__output3noconfigopenapi3index.sampleEmptyPathGet)
Mock.mock(/\/api\/sample\/form-data-array/, 'post', __test__output3noconfigopenapi3index.sampleFormDataArrayPost)
Mock.mock(/\/api\/sample\/mixed-path-body\/.*/, 'post', __test__output3noconfigopenapi3index.sampleMixedPathBodyIdPost)
Mock.mock(
  /\/api\/sample\/output-array-primitive/,
  'get',
  __test__output3noconfigopenapi3index.sampleOutputArrayPrimitiveGet
)
Mock.mock(/\/api\/sample\/output-boolean/, 'get', __test__output3noconfigopenapi3index.sampleOutputBooleanGet)
Mock.mock(/\/api\/sample\/output-empty/, 'get', __test__output3noconfigopenapi3index.sampleOutputEmptyGet)
Mock.mock(/\/api\/sample\/output-int64/, 'get', __test__output3noconfigopenapi3index.sampleOutputInt64Get)
Mock.mock(/\/api\/sample\/output-number/, 'get', __test__output3noconfigopenapi3index.sampleOutputNumberGet)
Mock.mock(/\/api\/sample\/output-string/, 'get', __test__output3noconfigopenapi3index.sampleOutputStringGet)
Mock.mock(/\/api\/sample\/path-body\/.*/, 'post', __test__output3noconfigopenapi3index.samplePathBodyIdPost)
Mock.mock(/\/api\/sample\/primitive-params/, 'get', __test__output3noconfigopenapi3index.samplePrimitiveParamsGet)
Mock.mock(/\/api\/sample\/query-body/, 'post', __test__output3noconfigopenapi3index.sampleQueryBodyPost)
Mock.mock(/\/api\/sample\/special-comment/, 'get', __test__output3noconfigopenapi3index.sampleSpecialCommentGet)
Mock.mock(/\/api\/sms\/create\/.*/, 'get', __test__output3noconfigopenapi3index.smsCreateVerificationEnumGet)
Mock.mock(
  /\/api\/test\/recommendBusinessTest/,
  'post',
  __test__output3noconfigopenapi3index.testRecommendBusinessTestPost
)
Mock.mock(/\/api\/todo\/event\/list/, 'get', __test__output3noconfigopenapi3index.todoEventListGet)
Mock.mock(/\/api\/user\/list/, 'get', __test__output3noconfigopenapi3index.userListGet)
Mock.mock(/\/api\/users\/.*/, 'get', __test__output3noconfigopenapi3index.usersIdGet)
Mock.mock(
  /\/emo-center\/api\/enterprise\/list/,
  'get',
  __test__output4noconfigwithcontenttypeswagger2index.emoCenterApiEnterpriseListGet
)
Mock.mock(
  /\/emo-center\/api\/v1\/tasty\/work-history\/.*/,
  'delete',
  __test__output4noconfigwithcontenttypeswagger2index.emoCenterApiV1TastyWorkHistoryIdDelete
)
Mock.mock(
  /\/api\/emo-center\/auth\/execute/,
  'put',
  __test__output4noconfigwithcontenttypeswagger2index.emoCenterAuthExecutePut
)
Mock.mock(
  /\/api\/emo-center\/effective\/dept/,
  'get',
  __test__output4noconfigwithcontenttypeswagger2index.emoCenterEffectiveDeptGet
)
Mock.mock(
  /\/api\/happyPlan\/addCustomer/,
  'get',
  __test__output4noconfigwithcontenttypeswagger2index.happyPlanAddCustomerGet
)
Mock.mock(
  /\/api\/import\/business-configs\/.*/,
  'get',
  __test__output4noconfigwithcontenttypeswagger2index.importBusinessConfigsBusinessKeyGet
)
Mock.mock(
  /\/api\/import\/business-configs\/.*/,
  'put',
  __test__output4noconfigwithcontenttypeswagger2index.importBusinessConfigsBusinessKeyPut
)
Mock.mock(
  /\/api\/mobile\/person\/resume\//,
  'get',
  __test__output4noconfigwithcontenttypeswagger2index.mobilePersonResumeGet
)
Mock.mock(
  /\/api\/sample\/all-path\/.*\/.*/,
  'get',
  __test__output4noconfigwithcontenttypeswagger2index.sampleAllPathTenantIdUserIdGet
)
Mock.mock(/\/api\/sample\/body-array/, 'post', __test__output4noconfigwithcontenttypeswagger2index.sampleBodyArrayPost)
Mock.mock(
  /\/api\/sample\/body-object/,
  'post',
  __test__output4noconfigwithcontenttypeswagger2index.sampleBodyObjectPost
)
Mock.mock(
  /\/api\/sample\/content-type/,
  'post',
  __test__output4noconfigwithcontenttypeswagger2index.sampleContentTypePost
)
Mock.mock(
  /\/api\/sample\/__empty-path__/,
  'get',
  __test__output4noconfigwithcontenttypeswagger2index.sampleEmptyPathGet
)
Mock.mock(
  /\/api\/sample\/form-data-array/,
  'post',
  __test__output4noconfigwithcontenttypeswagger2index.sampleFormDataArrayPost
)
Mock.mock(
  /\/api\/sample\/mixed-path-body\/.*/,
  'post',
  __test__output4noconfigwithcontenttypeswagger2index.sampleMixedPathBodyIdPost
)
Mock.mock(
  /\/api\/sample\/output-array-primitive/,
  'get',
  __test__output4noconfigwithcontenttypeswagger2index.sampleOutputArrayPrimitiveGet
)
Mock.mock(
  /\/api\/sample\/output-boolean/,
  'get',
  __test__output4noconfigwithcontenttypeswagger2index.sampleOutputBooleanGet
)
Mock.mock(
  /\/api\/sample\/output-empty/,
  'get',
  __test__output4noconfigwithcontenttypeswagger2index.sampleOutputEmptyGet
)
Mock.mock(
  /\/api\/sample\/output-int64/,
  'get',
  __test__output4noconfigwithcontenttypeswagger2index.sampleOutputInt64Get
)
Mock.mock(
  /\/api\/sample\/output-number/,
  'get',
  __test__output4noconfigwithcontenttypeswagger2index.sampleOutputNumberGet
)
Mock.mock(
  /\/api\/sample\/output-string/,
  'get',
  __test__output4noconfigwithcontenttypeswagger2index.sampleOutputStringGet
)
Mock.mock(
  /\/api\/sample\/path-body\/.*/,
  'post',
  __test__output4noconfigwithcontenttypeswagger2index.samplePathBodyIdPost
)
Mock.mock(
  /\/api\/sample\/primitive-params/,
  'get',
  __test__output4noconfigwithcontenttypeswagger2index.samplePrimitiveParamsGet
)
Mock.mock(/\/api\/sample\/query-body/, 'post', __test__output4noconfigwithcontenttypeswagger2index.sampleQueryBodyPost)
Mock.mock(
  /\/api\/sample\/special-comment/,
  'get',
  __test__output4noconfigwithcontenttypeswagger2index.sampleSpecialCommentGet
)
Mock.mock(/\/api\/users\/.*/, 'get', __test__output4noconfigwithcontenttypeswagger2index.usersIdGet)
Mock.mock(
  /\/api\/sample\/all-path\/.*\/.*/,
  'get',
  __test__output4noconfigwithcontenttypeopenapi3index.sampleAllPathTenantIdUserIdGet
)
Mock.mock(/\/api\/sample\/body-array/, 'post', __test__output4noconfigwithcontenttypeopenapi3index.sampleBodyArrayPost)
Mock.mock(
  /\/api\/sample\/body-object/,
  'post',
  __test__output4noconfigwithcontenttypeopenapi3index.sampleBodyObjectPost
)
Mock.mock(
  /\/api\/sample\/content-type/,
  'post',
  __test__output4noconfigwithcontenttypeopenapi3index.sampleContentTypePost
)
Mock.mock(/\/api\/sample\/cookie/, 'get', __test__output4noconfigwithcontenttypeopenapi3index.sampleCookieGet)
Mock.mock(
  /\/api\/sample\/__empty-path__/,
  'get',
  __test__output4noconfigwithcontenttypeopenapi3index.sampleEmptyPathGet
)
Mock.mock(
  /\/api\/sample\/form-data-array/,
  'post',
  __test__output4noconfigwithcontenttypeopenapi3index.sampleFormDataArrayPost
)
Mock.mock(
  /\/api\/sample\/mixed-path-body\/.*/,
  'post',
  __test__output4noconfigwithcontenttypeopenapi3index.sampleMixedPathBodyIdPost
)
Mock.mock(
  /\/api\/sample\/output-array-primitive/,
  'get',
  __test__output4noconfigwithcontenttypeopenapi3index.sampleOutputArrayPrimitiveGet
)
Mock.mock(
  /\/api\/sample\/output-boolean/,
  'get',
  __test__output4noconfigwithcontenttypeopenapi3index.sampleOutputBooleanGet
)
Mock.mock(
  /\/api\/sample\/output-empty/,
  'get',
  __test__output4noconfigwithcontenttypeopenapi3index.sampleOutputEmptyGet
)
Mock.mock(
  /\/api\/sample\/output-int64/,
  'get',
  __test__output4noconfigwithcontenttypeopenapi3index.sampleOutputInt64Get
)
Mock.mock(
  /\/api\/sample\/output-number/,
  'get',
  __test__output4noconfigwithcontenttypeopenapi3index.sampleOutputNumberGet
)
Mock.mock(
  /\/api\/sample\/output-string/,
  'get',
  __test__output4noconfigwithcontenttypeopenapi3index.sampleOutputStringGet
)
Mock.mock(
  /\/api\/sample\/path-body\/.*/,
  'post',
  __test__output4noconfigwithcontenttypeopenapi3index.samplePathBodyIdPost
)
Mock.mock(
  /\/api\/sample\/primitive-params/,
  'get',
  __test__output4noconfigwithcontenttypeopenapi3index.samplePrimitiveParamsGet
)
Mock.mock(/\/api\/sample\/query-body/, 'post', __test__output4noconfigwithcontenttypeopenapi3index.sampleQueryBodyPost)
Mock.mock(
  /\/api\/sample\/special-comment/,
  'get',
  __test__output4noconfigwithcontenttypeopenapi3index.sampleSpecialCommentGet
)
Mock.mock(
  /\/api\/sms\/create\/.*/,
  'get',
  __test__output4noconfigwithcontenttypeopenapi3index.smsCreateVerificationEnumGet
)
Mock.mock(
  /\/api\/test\/recommendBusinessTest/,
  'post',
  __test__output4noconfigwithcontenttypeopenapi3index.testRecommendBusinessTestPost
)
Mock.mock(/\/api\/todo\/event\/list/, 'get', __test__output4noconfigwithcontenttypeopenapi3index.todoEventListGet)
Mock.mock(/\/api\/user\/list/, 'get', __test__output4noconfigwithcontenttypeopenapi3index.userListGet)
Mock.mock(/\/api\/users\/.*/, 'get', __test__output4noconfigwithcontenttypeopenapi3index.usersIdGet)
Mock.mock(
  /\/emo-center\/api\/enterprise\/list/,
  'get',
  __test__output5customapibodyswagger2index.emoCenterApiEnterpriseListGet
)
Mock.mock(
  /\/emo-center\/api\/v1\/tasty\/work-history\/.*/,
  'delete',
  __test__output5customapibodyswagger2index.emoCenterApiV1TastyWorkHistoryIdDelete
)
Mock.mock(/\/api\/emo-center\/auth\/execute/, 'put', __test__output5customapibodyswagger2index.emoCenterAuthExecutePut)
Mock.mock(
  /\/api\/emo-center\/effective\/dept/,
  'get',
  __test__output5customapibodyswagger2index.emoCenterEffectiveDeptGet
)
Mock.mock(/\/api\/happyPlan\/addCustomer/, 'get', __test__output5customapibodyswagger2index.happyPlanAddCustomerGet)
Mock.mock(
  /\/api\/import\/business-configs\/.*/,
  'get',
  __test__output5customapibodyswagger2index.importBusinessConfigsBusinessKeyGet
)
Mock.mock(
  /\/api\/import\/business-configs\/.*/,
  'put',
  __test__output5customapibodyswagger2index.importBusinessConfigsBusinessKeyPut
)
Mock.mock(/\/api\/mobile\/person\/resume\//, 'get', __test__output5customapibodyswagger2index.mobilePersonResumeGet)
Mock.mock(
  /\/api\/sample\/all-path\/.*\/.*/,
  'get',
  __test__output5customapibodyswagger2index.sampleAllPathTenantIdUserIdGet
)
Mock.mock(/\/api\/sample\/body-array/, 'post', __test__output5customapibodyswagger2index.sampleBodyArrayPost)
Mock.mock(/\/api\/sample\/body-object/, 'post', __test__output5customapibodyswagger2index.sampleBodyObjectPost)
Mock.mock(/\/api\/sample\/content-type/, 'post', __test__output5customapibodyswagger2index.sampleContentTypePost)
Mock.mock(/\/api\/sample\/__empty-path__/, 'get', __test__output5customapibodyswagger2index.sampleEmptyPathGet)
Mock.mock(/\/api\/sample\/form-data-array/, 'post', __test__output5customapibodyswagger2index.sampleFormDataArrayPost)
Mock.mock(
  /\/api\/sample\/mixed-path-body\/.*/,
  'post',
  __test__output5customapibodyswagger2index.sampleMixedPathBodyIdPost
)
Mock.mock(
  /\/api\/sample\/output-array-primitive/,
  'get',
  __test__output5customapibodyswagger2index.sampleOutputArrayPrimitiveGet
)
Mock.mock(/\/api\/sample\/output-boolean/, 'get', __test__output5customapibodyswagger2index.sampleOutputBooleanGet)
Mock.mock(/\/api\/sample\/output-empty/, 'get', __test__output5customapibodyswagger2index.sampleOutputEmptyGet)
Mock.mock(/\/api\/sample\/output-int64/, 'get', __test__output5customapibodyswagger2index.sampleOutputInt64Get)
Mock.mock(/\/api\/sample\/output-number/, 'get', __test__output5customapibodyswagger2index.sampleOutputNumberGet)
Mock.mock(/\/api\/sample\/output-string/, 'get', __test__output5customapibodyswagger2index.sampleOutputStringGet)
Mock.mock(/\/api\/sample\/path-body\/.*/, 'post', __test__output5customapibodyswagger2index.samplePathBodyIdPost)
Mock.mock(/\/api\/sample\/primitive-params/, 'get', __test__output5customapibodyswagger2index.samplePrimitiveParamsGet)
Mock.mock(/\/api\/sample\/query-body/, 'post', __test__output5customapibodyswagger2index.sampleQueryBodyPost)
Mock.mock(/\/api\/sample\/special-comment/, 'get', __test__output5customapibodyswagger2index.sampleSpecialCommentGet)
Mock.mock(/\/api\/users\/.*/, 'get', __test__output5customapibodyswagger2index.usersIdGet)
Mock.mock(
  /\/api\/sample\/all-path\/.*\/.*/,
  'get',
  __test__output5customapibodyopenapi3index.sampleAllPathTenantIdUserIdGet
)
Mock.mock(/\/api\/sample\/body-array/, 'post', __test__output5customapibodyopenapi3index.sampleBodyArrayPost)
Mock.mock(/\/api\/sample\/body-object/, 'post', __test__output5customapibodyopenapi3index.sampleBodyObjectPost)
Mock.mock(/\/api\/sample\/content-type/, 'post', __test__output5customapibodyopenapi3index.sampleContentTypePost)
Mock.mock(/\/api\/sample\/cookie/, 'get', __test__output5customapibodyopenapi3index.sampleCookieGet)
Mock.mock(/\/api\/sample\/__empty-path__/, 'get', __test__output5customapibodyopenapi3index.sampleEmptyPathGet)
Mock.mock(/\/api\/sample\/form-data-array/, 'post', __test__output5customapibodyopenapi3index.sampleFormDataArrayPost)
Mock.mock(
  /\/api\/sample\/mixed-path-body\/.*/,
  'post',
  __test__output5customapibodyopenapi3index.sampleMixedPathBodyIdPost
)
Mock.mock(
  /\/api\/sample\/output-array-primitive/,
  'get',
  __test__output5customapibodyopenapi3index.sampleOutputArrayPrimitiveGet
)
Mock.mock(/\/api\/sample\/output-boolean/, 'get', __test__output5customapibodyopenapi3index.sampleOutputBooleanGet)
Mock.mock(/\/api\/sample\/output-empty/, 'get', __test__output5customapibodyopenapi3index.sampleOutputEmptyGet)
Mock.mock(/\/api\/sample\/output-int64/, 'get', __test__output5customapibodyopenapi3index.sampleOutputInt64Get)
Mock.mock(/\/api\/sample\/output-number/, 'get', __test__output5customapibodyopenapi3index.sampleOutputNumberGet)
Mock.mock(/\/api\/sample\/output-string/, 'get', __test__output5customapibodyopenapi3index.sampleOutputStringGet)
Mock.mock(/\/api\/sample\/path-body\/.*/, 'post', __test__output5customapibodyopenapi3index.samplePathBodyIdPost)
Mock.mock(/\/api\/sample\/primitive-params/, 'get', __test__output5customapibodyopenapi3index.samplePrimitiveParamsGet)
Mock.mock(/\/api\/sample\/query-body/, 'post', __test__output5customapibodyopenapi3index.sampleQueryBodyPost)
Mock.mock(/\/api\/sample\/special-comment/, 'get', __test__output5customapibodyopenapi3index.sampleSpecialCommentGet)
Mock.mock(/\/api\/sms\/create\/.*/, 'get', __test__output5customapibodyopenapi3index.smsCreateVerificationEnumGet)
Mock.mock(
  /\/api\/test\/recommendBusinessTest/,
  'post',
  __test__output5customapibodyopenapi3index.testRecommendBusinessTestPost
)
Mock.mock(/\/api\/todo\/event\/list/, 'get', __test__output5customapibodyopenapi3index.todoEventListGet)
Mock.mock(/\/api\/user\/list/, 'get', __test__output5customapibodyopenapi3index.userListGet)
Mock.mock(/\/api\/users\/.*/, 'get', __test__output5customapibodyopenapi3index.usersIdGet)
Mock.mock(
  /\/emo-center\/api\/enterprise\/list/,
  'get',
  __test__output6usefetchswagger2index.emoCenterApiEnterpriseListGet
)
Mock.mock(
  /\/emo-center\/api\/v1\/tasty\/work-history\/.*/,
  'delete',
  __test__output6usefetchswagger2index.emoCenterApiV1TastyWorkHistoryIdDelete
)
Mock.mock(/\/api\/emo-center\/auth\/execute/, 'put', __test__output6usefetchswagger2index.emoCenterAuthExecutePut)
Mock.mock(/\/api\/emo-center\/effective\/dept/, 'get', __test__output6usefetchswagger2index.emoCenterEffectiveDeptGet)
Mock.mock(/\/api\/happyPlan\/addCustomer/, 'get', __test__output6usefetchswagger2index.happyPlanAddCustomerGet)
Mock.mock(
  /\/api\/import\/business-configs\/.*/,
  'get',
  __test__output6usefetchswagger2index.importBusinessConfigsBusinessKeyGet
)
Mock.mock(
  /\/api\/import\/business-configs\/.*/,
  'put',
  __test__output6usefetchswagger2index.importBusinessConfigsBusinessKeyPut
)
Mock.mock(/\/api\/mobile\/person\/resume\//, 'get', __test__output6usefetchswagger2index.mobilePersonResumeGet)
Mock.mock(/\/api\/sample\/all-path\/.*\/.*/, 'get', __test__output6usefetchswagger2index.sampleAllPathTenantIdUserIdGet)
Mock.mock(/\/api\/sample\/body-array/, 'post', __test__output6usefetchswagger2index.sampleBodyArrayPost)
Mock.mock(/\/api\/sample\/body-object/, 'post', __test__output6usefetchswagger2index.sampleBodyObjectPost)
Mock.mock(/\/api\/sample\/content-type/, 'post', __test__output6usefetchswagger2index.sampleContentTypePost)
Mock.mock(/\/api\/sample\/__empty-path__/, 'get', __test__output6usefetchswagger2index.sampleEmptyPathGet)
Mock.mock(/\/api\/sample\/form-data-array/, 'post', __test__output6usefetchswagger2index.sampleFormDataArrayPost)
Mock.mock(/\/api\/sample\/mixed-path-body\/.*/, 'post', __test__output6usefetchswagger2index.sampleMixedPathBodyIdPost)
Mock.mock(
  /\/api\/sample\/output-array-primitive/,
  'get',
  __test__output6usefetchswagger2index.sampleOutputArrayPrimitiveGet
)
Mock.mock(/\/api\/sample\/output-boolean/, 'get', __test__output6usefetchswagger2index.sampleOutputBooleanGet)
Mock.mock(/\/api\/sample\/output-empty/, 'get', __test__output6usefetchswagger2index.sampleOutputEmptyGet)
Mock.mock(/\/api\/sample\/output-int64/, 'get', __test__output6usefetchswagger2index.sampleOutputInt64Get)
Mock.mock(/\/api\/sample\/output-number/, 'get', __test__output6usefetchswagger2index.sampleOutputNumberGet)
Mock.mock(/\/api\/sample\/output-string/, 'get', __test__output6usefetchswagger2index.sampleOutputStringGet)
Mock.mock(/\/api\/sample\/path-body\/.*/, 'post', __test__output6usefetchswagger2index.samplePathBodyIdPost)
Mock.mock(/\/api\/sample\/primitive-params/, 'get', __test__output6usefetchswagger2index.samplePrimitiveParamsGet)
Mock.mock(/\/api\/sample\/query-body/, 'post', __test__output6usefetchswagger2index.sampleQueryBodyPost)
Mock.mock(/\/api\/sample\/special-comment/, 'get', __test__output6usefetchswagger2index.sampleSpecialCommentGet)
Mock.mock(/\/api\/users\/.*/, 'get', __test__output6usefetchswagger2index.usersIdGet)
Mock.mock(/\/api\/sample\/all-path\/.*\/.*/, 'get', __test__output6usefetchopenapi3index.sampleAllPathTenantIdUserIdGet)
Mock.mock(/\/api\/sample\/body-array/, 'post', __test__output6usefetchopenapi3index.sampleBodyArrayPost)
Mock.mock(/\/api\/sample\/body-object/, 'post', __test__output6usefetchopenapi3index.sampleBodyObjectPost)
Mock.mock(/\/api\/sample\/content-type/, 'post', __test__output6usefetchopenapi3index.sampleContentTypePost)
Mock.mock(/\/api\/sample\/cookie/, 'get', __test__output6usefetchopenapi3index.sampleCookieGet)
Mock.mock(/\/api\/sample\/__empty-path__/, 'get', __test__output6usefetchopenapi3index.sampleEmptyPathGet)
Mock.mock(/\/api\/sample\/form-data-array/, 'post', __test__output6usefetchopenapi3index.sampleFormDataArrayPost)
Mock.mock(/\/api\/sample\/mixed-path-body\/.*/, 'post', __test__output6usefetchopenapi3index.sampleMixedPathBodyIdPost)
Mock.mock(
  /\/api\/sample\/output-array-primitive/,
  'get',
  __test__output6usefetchopenapi3index.sampleOutputArrayPrimitiveGet
)
Mock.mock(/\/api\/sample\/output-boolean/, 'get', __test__output6usefetchopenapi3index.sampleOutputBooleanGet)
Mock.mock(/\/api\/sample\/output-empty/, 'get', __test__output6usefetchopenapi3index.sampleOutputEmptyGet)
Mock.mock(/\/api\/sample\/output-int64/, 'get', __test__output6usefetchopenapi3index.sampleOutputInt64Get)
Mock.mock(/\/api\/sample\/output-number/, 'get', __test__output6usefetchopenapi3index.sampleOutputNumberGet)
Mock.mock(/\/api\/sample\/output-string/, 'get', __test__output6usefetchopenapi3index.sampleOutputStringGet)
Mock.mock(/\/api\/sample\/path-body\/.*/, 'post', __test__output6usefetchopenapi3index.samplePathBodyIdPost)
Mock.mock(/\/api\/sample\/primitive-params/, 'get', __test__output6usefetchopenapi3index.samplePrimitiveParamsGet)
Mock.mock(/\/api\/sample\/query-body/, 'post', __test__output6usefetchopenapi3index.sampleQueryBodyPost)
Mock.mock(/\/api\/sample\/special-comment/, 'get', __test__output6usefetchopenapi3index.sampleSpecialCommentGet)
Mock.mock(/\/api\/sms\/create\/.*/, 'get', __test__output6usefetchopenapi3index.smsCreateVerificationEnumGet)
Mock.mock(
  /\/api\/test\/recommendBusinessTest/,
  'post',
  __test__output6usefetchopenapi3index.testRecommendBusinessTestPost
)
Mock.mock(/\/api\/todo\/event\/list/, 'get', __test__output6usefetchopenapi3index.todoEventListGet)
Mock.mock(/\/api\/user\/list/, 'get', __test__output6usefetchopenapi3index.userListGet)
Mock.mock(/\/api\/users\/.*/, 'get', __test__output6usefetchopenapi3index.usersIdGet)
Mock.mock(
  /\/prefix\/api\/sample\/all-path\/.*\/.*/,
  'get',
  __test__output7fulloptionsswagger2index.apiSampleAllPathTenantIdUserIdGet
)
Mock.mock(/\/prefix\/api\/sample\/body-array/, 'post', __test__output7fulloptionsswagger2index.apiSampleBodyArrayPost)
Mock.mock(/\/prefix\/api\/sample\/body-object/, 'post', __test__output7fulloptionsswagger2index.apiSampleBodyObjectPost)
Mock.mock(
  /\/prefix\/api\/sample\/content-type/,
  'post',
  __test__output7fulloptionsswagger2index.apiSampleContentTypePost
)
Mock.mock(/\/prefix\/api\/sample\/__empty-path__/, 'get', __test__output7fulloptionsswagger2index.apiSampleEmptyPathGet)
Mock.mock(
  /\/prefix\/api\/sample\/form-data-array/,
  'post',
  __test__output7fulloptionsswagger2index.apiSampleFormDataArrayPost
)
Mock.mock(
  /\/prefix\/api\/sample\/mixed-path-body\/.*/,
  'post',
  __test__output7fulloptionsswagger2index.apiSampleMixedPathBodyIdPost
)
Mock.mock(
  /\/prefix\/api\/sample\/output-array-primitive/,
  'get',
  __test__output7fulloptionsswagger2index.apiSampleOutputArrayPrimitiveGet
)
Mock.mock(
  /\/prefix\/api\/sample\/path-body\/.*/,
  'post',
  __test__output7fulloptionsswagger2index.apiSamplePathBodyIdPost
)
Mock.mock(
  /\/prefix\/api\/sample\/primitive-params/,
  'get',
  __test__output7fulloptionsswagger2index.apiSamplePrimitiveParamsGet
)
Mock.mock(/\/prefix\/api\/sample\/query-body/, 'post', __test__output7fulloptionsswagger2index.apiSampleQueryBodyPost)
Mock.mock(/\/prefix\/api\/users\/.*/, 'get', __test__output7fulloptionsswagger2index.apiUsersIdGet)
Mock.mock(
  /\/prefix\/api\/sample\/all-path\/.*\/.*/,
  'get',
  __test__output7fulloptionsopenapi3index.apiSampleAllPathTenantIdUserIdGet
)
Mock.mock(/\/prefix\/api\/sample\/body-array/, 'post', __test__output7fulloptionsopenapi3index.apiSampleBodyArrayPost)
Mock.mock(/\/prefix\/api\/sample\/body-object/, 'post', __test__output7fulloptionsopenapi3index.apiSampleBodyObjectPost)
Mock.mock(
  /\/prefix\/api\/sample\/content-type/,
  'post',
  __test__output7fulloptionsopenapi3index.apiSampleContentTypePost
)
Mock.mock(/\/prefix\/api\/sample\/cookie/, 'get', __test__output7fulloptionsopenapi3index.apiSampleCookieGet)
Mock.mock(/\/prefix\/api\/sample\/__empty-path__/, 'get', __test__output7fulloptionsopenapi3index.apiSampleEmptyPathGet)
Mock.mock(
  /\/prefix\/api\/sample\/form-data-array/,
  'post',
  __test__output7fulloptionsopenapi3index.apiSampleFormDataArrayPost
)
Mock.mock(
  /\/prefix\/api\/sample\/mixed-path-body\/.*/,
  'post',
  __test__output7fulloptionsopenapi3index.apiSampleMixedPathBodyIdPost
)
Mock.mock(
  /\/prefix\/api\/sample\/output-array-primitive/,
  'get',
  __test__output7fulloptionsopenapi3index.apiSampleOutputArrayPrimitiveGet
)
Mock.mock(
  /\/prefix\/api\/sample\/path-body\/.*/,
  'post',
  __test__output7fulloptionsopenapi3index.apiSamplePathBodyIdPost
)
Mock.mock(
  /\/prefix\/api\/sample\/primitive-params/,
  'get',
  __test__output7fulloptionsopenapi3index.apiSamplePrimitiveParamsGet
)
Mock.mock(/\/prefix\/api\/sample\/query-body/, 'post', __test__output7fulloptionsopenapi3index.apiSampleQueryBodyPost)
Mock.mock(/\/prefix\/api\/users\/.*/, 'get', __test__output7fulloptionsopenapi3index.apiUsersIdGet)
