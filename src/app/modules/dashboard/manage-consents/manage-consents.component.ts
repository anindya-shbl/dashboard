import { Component } from '@angular/core';
// import { CommonService } from '../../../services/common.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { WebEngageService } from '../../../services/web-engage.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-manage-consents',
  templateUrl: './manage-consents.component.html',
  styleUrl: './manage-consents.component.scss'
})
export class ManageConsents {

  tabName: any = '';
  isloading: boolean = false;
  selectedHistoryType: 'ALL' | 'EARN' | 'REDEEM' | 'EXPIRE' = 'ALL';

  constructor(private authService: AuthService, private spinner: NgxSpinnerService, ) { }

  public consentsHistory: any[] = [];
  public latestConsent: any | null = null;
  public isConsentGiven: boolean = false;
  public isSavingConsent: boolean = false;
  public consentErrorMessage: string = '';


  ngOnInit(): void {
    this.tabName = 'My Consents';
    this.getCurrentConsentStatus();
    this.getConsentsHistory();
  }

  getCurrentConsentStatus() {
    // this.spinner.show();
    const userId = String(this.authService.UserId || '');
    if (!userId || localStorage.getItem(`locationConsent_${userId}`) == 'true') {
      this.isConsentGiven = true;
      return;
    }
    this.isConsentGiven = false;
  }
  
  getConsentsHistory() {
    this.authService.getConsentsHistory().subscribe({
      next: (response: any) => {
        console.log('Consents history response:', response);
        this.consentsHistory = (response?.data ?? []).map((consent: any) => ({
          ...consent,
          CreateDate: this.parseMongoDate(consent.CreateDate)
        }));
        this.latestConsent = this.consentsHistory[0] ?? null;
      },
      error: (error: any) => {
        console.error('Failed to fetch consents history:', error);
      }
    });
  }

  private parseMongoDate(value: any): Date | null {
    const dateValue = value?.$date?.$numberLong ?? value?.$date ?? value;
    if (dateValue === null || dateValue === undefined || dateValue === '') {
      return null;
    }

    const isEpoch = typeof dateValue === 'number'
      || (typeof dateValue === 'string' && /^\d+$/.test(dateValue));
    const date = isEpoch ? new Date(Number(dateValue)) : new Date(dateValue);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  onConsentClick(event: Event): void {
    const checkbox = event.currentTarget as HTMLInputElement;
    const consentGiven = checkbox.checked;
    const userId = String(this.authService.UserId || '');
    if (!userId || this.isSavingConsent) {
      checkbox.checked = this.isConsentGiven;
      this.consentErrorMessage = 'Unable to save consent. Please sign in and try again.';
      return;
    }

    this.isSavingConsent = true;
    this.consentErrorMessage = '';
    this.authService.setConsentGiven(consentGiven).subscribe({
      next: () => {
        localStorage.setItem(`locationConsent_${userId}`, String(consentGiven));
        this.isConsentGiven = consentGiven;
        this.isSavingConsent = false;
        this.getConsentsHistory();
      },
      error: () => {
        checkbox.checked = this.isConsentGiven;
        this.isSavingConsent = false;
        this.consentErrorMessage = 'Could not save your consent. Please try again.';
      }
    });
  }
  

}
