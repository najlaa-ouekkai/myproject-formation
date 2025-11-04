import {expect, test} from '@playwright/test'
import {PracticeForm} from '../POM/PracticeFormEnv'


test.only('demo10', async({page}) => {
    await page.goto(process.env.URL!);
    const PF = new PracticeForm (page);
    await PF.gesteMetier();



}
)