import { Component } from '@angular/core';
// import { CommonService } from '../../../services/common.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { WebEngageService } from '../../../services/web-engage.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-my-loyalty-coins-history',
  templateUrl: './my-loyalty-coins-history.component.html',
  styleUrl: './my-loyalty-coins-history.component.scss'
})
export class MyLoyaltyCoinsHistory {

  tabName: any = '';
  isloading: boolean = false;
  selectedHistoryType: 'ALL' | 'EARN' | 'REDEEM' | 'EXPIRE' = 'ALL';

  constructor(private authService: AuthService, private spinner: NgxSpinnerService, private webengageService: WebEngageService) { }
  public loyaltyBalance : number = 0;
  public loyaltyHistory : any = [];
  public loyaltyCredit : number = 0;
  public loyaltyDebit : number = 0;
  public loyaltyExpired : number = 0;
  public expiry_message : string = '';
  public totalNoOfRecords : number = 0;
  public totalNoOfDisplayedRecords : number = 0;
  public totalNoOfPages : number = 0;
  public currentPage: number = 1;
  public recordsPerPage: number = 20;

  get pageNumbers(): number[] {
    return Array.from({ length: this.totalNoOfPages }, (_, index) => index + 1);
  }

  ngOnInit(): void {
    this.tabName = 'Loyalty Coins';
    this.getLoyaltyCoinsHistory();
    this.getLoyaltyBalance();
  }

  getLoyaltyBalance() {
    // this.spinner.show();
    this.authService.getLoyaltyBalance('loyalty/get_loyalty_balance').subscribe((res: any) => {
      res = {"data":{"total_cr":591,"total_dr":393.35,"expired_point":0,"actual_balance":197.65,"soft_redeemed_points":41.87,"usable_balance":155.78,"nearby_expiry_message":"17.66 coins expiring on 24 Mar 2027"},"message":"Loyalty balance retrieved successfully","response_code":"1"};
      if (res && res['response_code'] == 1) {
        this.loyaltyBalance = res['data']['usable_balance'];
        this.loyaltyCredit = res['data']['total_cr'];
        this.loyaltyDebit = res['data']['total_dr'];
        this.loyaltyExpired = res['data']['expired_point'];
        this.expiry_message = res['data']['nearby_expiry_message'];
        
        if (this.loyaltyBalance > 0) {
          // this.useLoyaltyCoin = true;
        } else {
          // this.useLoyaltyCoin = false;
        }
        // this.spinner.hide();
      } else {
        // this.walletInfo = [];
        this.loyaltyBalance = 0;
        // this.useLoyaltyCoin = false;
        // this.spinner.hide();
      }
      console.log('loyaltyBalance info',res, this.loyaltyBalance);
    });
  }
  
  getLoyaltyCoinsHistory() {
    this.authService.getLoyaltyInterface(
      `loyalty/get_loyalty_transaction_history?PageNo=${this.currentPage}&PageSize=${this.recordsPerPage}&Type=${this.selectedHistoryType}`
    ).subscribe((res: any) => {
      console.log('loyaltyHistory staging info',res);
      if (res && res['response_code'] == 1) {
          this.loyaltyHistory = res['data'];
          this.totalNoOfRecords = res['totalRecords'];
          this.totalNoOfDisplayedRecords = this.loyaltyHistory.length;
          this.totalNoOfPages = Math.ceil(this.totalNoOfRecords / this.recordsPerPage);
          console.log('loyaltyHistory info',res, this.loyaltyHistory);
       }
       else {
        console.log('something went wrong');
       }
    });
  }

  filterHistory(type: 'ALL' | 'EARN' | 'REDEEM' | 'EXPIRE', event: Event): void {
    event.preventDefault();
    if (type === this.selectedHistoryType) {
      return;
    }

    this.selectedHistoryType = type;
    this.currentPage = 1;
    this.getLoyaltyCoinsHistory();
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalNoOfPages || page === this.currentPage) {
      return;
    }

    this.currentPage = page;
    this.getLoyaltyCoinsHistory();
  }

  previousPage(): void {
    this.goToPage(this.currentPage - 1);
  }

  nextPage(): void {
    this.goToPage(this.currentPage + 1);
  }

  trackByIndex(index: number): number {
    return index;
  }
  gotoJitoSearch() {
    window.location.href = 'https://stage.sastasundar.com/jitosearch';
  }

}
