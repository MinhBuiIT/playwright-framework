import { CommonUtil } from '../utils/CommonUtil';
import { test as baseTest } from './pom-fixture';

type CommonUtilsType = {
  commonUtil: CommonUtil;
};

const test = baseTest.extend<CommonUtilsType>({
  commonUtil: async ({}, use) => {
    await use(new CommonUtil());
  }
});
export { test };
