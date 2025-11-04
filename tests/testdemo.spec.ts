import {expect, test} from '@playwright/test'
import {PracticeForm} from '../POM/PracticeForm'

test('demo', async({page}) => {
    await page.goto('https://demoqa.com/text-box')
    await page.locator('#userName').fill('naj')
    await page.locator('#userEmail').fill('naj@test.com')
    await page.locator('#currentAddress').fill('1 place des Marseillais')
    await page.locator('#permanentAddress').fill('1 place des Marseillais')
    await page.locator('submit').click()
}
)

test('demo2', async({page}) => {
    await page.goto('https://demoqa.com/checkbox')
    await page.getByRole('button', { name: 'Toggle' }).first().click();
   await page.getByRole('listitem').filter({ hasText: /^Desktop$/ }).getByLabel('Toggle').click();
   await page.getByText('Commands', { exact: true }).check();
   await expect(page.getByText('Commands', { exact: true })).toBeChecked();
   await page.locator('label').filter({ hasText: 'Documents' }).getByRole('img').first().check();
  await expect(page.locator('label').filter({ hasText: 'Documents' }).getByRole('img').first()).toBeChecked();

}
)

test('demo4', async({page}) => {
    await page.goto('https://demoqa.com/upload-download');
    const inputFile = page.locator('#uploadFile');
    await inputFile.setInputFiles("Users/nouekkai/DocumentsDocuments/Formation PW.txt");
    await expect(page.locator('text= Formation PW.txt')).toBeVisible();


}
)

test('demo5', async({page}) => {
    await page.goto('https://demoqa.com/automation-practice-form');
    await page.locator('#firstName').fill('test');
    await page.locator('#lastName').fill('naj');
    await page.locator('#userEmail').fill('naj@test.com');
    await page.locator('#gender-radio-2').check();
    await page.locator('#userNumber').fill('0768045506');
    await page.locator('#subjectsContainer').fill('testautodemo');
    await page.locator('#hobbies-checkbox-2').check();
    await page.locator('#hobbies-checkbox-3').check();

    const inputFile = page.locator('#uploadPicture');
    await inputFile.setInputFiles("/Users/nouekkai/Pictures/fleur.jpg");
    await expect(page.locator('text= fleur.jpg')).toBeVisible();


}
)


test('demo6', async({page}) => {
    await page.goto('https://demoqa.com/automation-practice-form');
    const PF = new PracticeForm (page);
    await PF.gesteMetier();
    const inputFile = page.locator('#uploadPicture');
    await inputFile.setInputFiles("/Users/nouekkai/Pictures/fleur.jpg");
    //await expect(page.locator('text= fleur.jpg')).toBeVisible()


}
)


test('demo8', async({page}) => {
    await page.goto('https://demoqa.com/automation-practice-form');
    



}
)

test.only('demo9',
    {
    tag: ['@testag'],
    },

async({page}) => {
    await page.goto('https://demoqa.com/automation-practice-form');
    
}
)