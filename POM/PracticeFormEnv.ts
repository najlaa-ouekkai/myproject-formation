import { Locator,Page } from "@playwright/test";


export class PracticeForm{

    InputLastName: Locator;
    InputFirstNale: Locator;
    UserMail: Locator;
    UserGender: Locator;
    UserNumber: Locator;
    Subject : Locator;
    HobbiesReading: Locator;
    HobbiesMusic: Locator;

    constructor(private page: Page){

        this.InputFirstNale = this.page.locator('#firstName')
        this.InputLastName = this.page.locator('#lastName')
        this.UserMail = this.page.locator('#userEmail')
        this.UserGender = this.page.getByText('Female')
        this.UserNumber = this.page.locator('#userNumber')
        this.Subject = this.page.locator('#subjectsContainer')
        this.HobbiesReading = this.page.getByText('Reading')
        this.HobbiesMusic = this.page.getByText('Music')
    }
    
    async goto(){
        await this.page.goto('/practiceForm');
    }

    async gesteMetier(){
        await this.InputFirstNale.fill(process.env.LASTNAME!)
        await this.InputLastName.fill(process.env.FIRSTNAME!)
        await this.UserMail.fill('naj@test.eu')
        await this.UserGender.click()
        await this.UserNumber.fill('0768045506')
        await this.HobbiesReading.click()
        await this.HobbiesMusic.click()
    }



}

