import {test as base} from '@playwright/test'
import { PracticeForm } from '../POM/PracticeForm'


type Fixtures = {

    praform : PracticeForm;

};

const test = base.extend<Fixtures>({
   praform: async ({page}, use) =>{
            await use (new PracticeForm(page));
   },
});

const expect = base.expect;
export {test, expect}