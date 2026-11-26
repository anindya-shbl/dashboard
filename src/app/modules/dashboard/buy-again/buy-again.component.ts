import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { OrderService } from '../../../services/order.service';
import { CommonService } from '../../../services/common.service';
import { AuthService } from '../../../services/auth.service';
import { NgxIndexedDBService } from 'ngx-indexed-db';
import { CookieService } from 'ngx-cookie-service';
import { NgxSpinnerService } from 'ngx-spinner';
import { catchError, switchMap } from 'rxjs/operators';
import { forkJoin, of } from 'rxjs';

@Component({
  selector: 'app-buy-again',
  templateUrl: './buy-again.component.html',
  styleUrl: './buy-again.component.scss'
})
export class BuyAgainComponent implements OnInit {

  constructor(
    public CommonService: CommonService, 
    private orderService : OrderService, 
    private authService: AuthService, 
    private dbService: NgxIndexedDBService,
    private spinner: NgxSpinnerService,
    private cookieService: CookieService
  ){}

  buyAgainList : any= [];
  selectedTab: any = 'patient';
  respMsg: any = '';
  isResp: boolean = false; 
  loyaltyConfig:any [] = this.authService.LoyaltyConfigData.LoyaltyConfig;

  @ViewChild('buyagainModal') buyagainModal: any;
  // @Output() newItemEvent = new EventEmitter<any>();

  ngOnInit(): void {
    this.isResp = false;
    this.recenrOrders();
  }

  recenrOrders(){
    this.spinner.show();
    this.buyAgainList = []; 
    this.orderService.getBuyAgainList('webapi/order/reOrderList').subscribe((res: any) => {
    //   console.log('reorder list', res);
      res = {"data":{"PatientmedorderList":[{"MyFamilyId":1792179,"PatientName":"Anindya Bhattacharya","LastOrderId":101004462120,"LastOrderLatestDate":"2026-11-23 00:00:00","ItemList":[{"OrderId":101004462120,"OrderType":"P","OrderDate":"2026-11-23 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":1792179,"ProductId":328950,"SltProdCategory":null,"SourceProductId":10158323,"IsPrescriptionUploaded":0,"PatientName":"Anindya Bhattacharya","PrescriptionOTC":"P","MRP":302.71,"DisplayName":"Cilacar M 10\/50 Tablet (15 Tab)","ProductName":"Cilacar M","ProductImage":"Cilacar-M-1749619370-10158323-a.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101004462120,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":248.22,"EncodeProdId":"blf7js","CustomProductName":"","Brand":"J.b. Chemicals & Pharmaceuticals Ltd.(m)","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2028-06-30","Salts":{"NameSearch":"cilnidipine + metoprolol","SaltStrengthRaw":"Cilnidipine 10mg + Metoprolol 50mg","SaltSchedule":"H","SaltStrength":"CILNIDIPINE10MGMETOPROLOL50MG","Id":1362,"Code":"SN01692","Name":"Cilnidipine + Metoprolol","SaltCategory":""},"MfgGroup":"J.B. Chemicals & Pharmaceuticals Ltd.(M)"},{"OrderId":101003825581,"OrderType":"P","OrderDate":"2026-09-03 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":1792179,"ProductId":254821,"SltProdCategory":null,"SourceProductId":10084210,"IsPrescriptionUploaded":0,"PatientName":"Anindya Bhattacharya","PrescriptionOTC":"P","MRP":95.62,"DisplayName":"Dapaone M 5 mg\/500 mg Tablet (10 Tab)","ProductName":"Dapaone M","ProductImage":"","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003825581,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":78.41,"EncodeProdId":"tp7fuh","CustomProductName":"","Brand":"Msn Laboratories Private Limited","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2028-09-30","Salts":{"NameSearch":"dapagliflozin + metformin","SaltStrengthRaw":"Dapagliflozin 5mg + Metformin 500mg","SaltSchedule":"G","SaltStrength":"DAPAGLIFLOZIN5MGMETFORMIN500MG","Id":3137,"Code":"SN02736","Name":"Dapagliflozin + Metformin","SaltCategory":""},"MfgGroup":"Msn Laboratories Private Limited"},{"OrderId":101004462120,"OrderType":"P","OrderDate":"2026-11-23 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":1792179,"ProductId":276116,"SltProdCategory":null,"SourceProductId":10105501,"IsPrescriptionUploaded":0,"PatientName":"Anindya Bhattacharya","PrescriptionOTC":"P","MRP":77.77,"DisplayName":"Tvs 10 mg Tablet (15 Tab)","ProductName":"Tvs","ProductImage":"Tvs-1668585861-10105501-1.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101004462120,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":63.77,"EncodeProdId":"rf95hlj","CustomProductName":"","Brand":"Shine Pharmaceuticals Limited","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2029-07-31","Salts":{"NameSearch":"atorvastatin","SaltStrengthRaw":"Atorvastatin 10mg","SaltSchedule":"H","SaltStrength":"ATORVASTATIN10MG","Id":598,"Code":"SN00620","Name":"Atorvastatin","SaltCategory":""},"MfgGroup":"Shine Pharmaceuticals Limited"}],"ItemListOFS":[]},{"MyFamilyId":1257942,"PatientName":"Shila Das","LastOrderId":101003960144,"LastOrderLatestDate":"2026-09-21 00:00:00","ItemList":[{"OrderId":101003765398,"OrderType":"P","OrderDate":"2026-08-27 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":1257942,"ProductId":226618,"SltProdCategory":null,"SourceProductId":10056010,"IsPrescriptionUploaded":0,"PatientName":"Shila Das","PrescriptionOTC":"P","MRP":350,"DisplayName":"Nanofast 4X 30 ml Solution","ProductName":"Nanofast 4X","ProductImage":"","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003765398,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":0,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":287,"EncodeProdId":"j5fdl9","CustomProductName":"","Brand":"Pharmed Limited","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2028-07-31","Salts":{"NameSearch":"diclofenac","SaltStrengthRaw":"Diclofenac Diethylamine 4.64%w\/v + Absolute Alcohol 10%v\/v","SaltSchedule":"H","SaltStrength":"ABSOLUTEALCOHOL10VVDICLOFENACDIETHYLAMINE4.64WV","Id":609,"Code":"SN00631","Name":"Diclofenac","SaltCategory":""},"MfgGroup":"Pharmed Limited"},{"OrderId":101003960144,"OrderType":"P","OrderDate":"2026-09-21 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":1257942,"ProductId":200223,"SltProdCategory":null,"SourceProductId":10029554,"IsPrescriptionUploaded":0,"PatientName":"Shila Das","PrescriptionOTC":"P","MRP":216.72,"DisplayName":"Telma 40 mg Tablet (30 Tab)","ProductName":"Telma","ProductImage":"Telma-1778050200-10029554-a.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003960144,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":177.71,"EncodeProdId":"d3zefz","CustomProductName":"","Brand":"Glenmark Pharmaceuticals Ltd.(s)","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2029-02-28","Salts":{"NameSearch":"telmisartan","SaltStrengthRaw":"Telmisartan 40mg","SaltSchedule":"H","SaltStrength":"TELMISARTAN40MG","Id":540,"Code":"SN00562","Name":"Telmisartan","SaltCategory":""},"MfgGroup":"Glenmark Pharmaceuticals Ltd.(S)"},{"OrderId":101003765398,"OrderType":"P","OrderDate":"2026-08-27 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":1257942,"ProductId":176160,"SltProdCategory":null,"SourceProductId":10005719,"IsPrescriptionUploaded":0,"PatientName":"Shila Das","PrescriptionOTC":"P","MRP":275,"DisplayName":"Zerodol TH 4 mg Tablet (10 Tab)","ProductName":"Zerodol TH","ProductImage":"Zerodol-TH-1697266289-10005719-1.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003765398,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":225.5,"EncodeProdId":"mbddrh","CustomProductName":"","Brand":"Ipca Laboratories Ltd.(d)","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2029-06-30","Salts":{"NameSearch":"aceclofenac + thiocolchicoside","SaltStrengthRaw":"Aceclofenac 100mg + Thiocolchicoside 4mg","SaltSchedule":"H","SaltStrength":"ACECLOFENAC100MGTHIOCOLCHICOSIDE4MG","Id":1399,"Code":"SN01729","Name":"Aceclofenac + Thiocolchicoside","SaltCategory":""},"MfgGroup":"Ipca Laboratories Ltd.(D)"}],"ItemListOFS":[]},{"MyFamilyId":2089788,"PatientName":"Anindya Bhattacharya","LastOrderId":101003930887,"LastOrderLatestDate":"2026-09-16 00:00:00","ItemList":[{"OrderId":101003930887,"OrderType":"P","OrderDate":"2026-09-16 00:00:00","CustUserId":800027,"ItemQuantity":2,"MyFamilyId":2089788,"ProductId":251757,"SltProdCategory":null,"SourceProductId":10081147,"IsPrescriptionUploaded":0,"PatientName":"Anindya Bhattacharya","PrescriptionOTC":"P","MRP":171,"DisplayName":"Dazit 5 mg Tablet (15 Tab)","ProductName":"Dazit","ProductImage":"Dazit-1663317980-10081147-1.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003930887,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":140.22,"EncodeProdId":"yj9425","CustomProductName":"","Brand":"Sun Pharmaceutical Industries Ltd.","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2028-07-31","Salts":{"NameSearch":"desloratadine","SaltStrengthRaw":"Desloratadine 5mg","SaltSchedule":"H","SaltStrength":"DESLORATADINE5MG","Id":5,"Code":"SN00005","Name":"Desloratadine","SaltCategory":""},"MfgGroup":"Sun Pharmaceutical Industries Ltd."},{"OrderId":101003930887,"OrderType":"P","OrderDate":"2026-09-16 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":2089788,"ProductId":182356,"SltProdCategory":null,"SourceProductId":10011987,"IsPrescriptionUploaded":0,"PatientName":"Anindya Bhattacharya","PrescriptionOTC":"P","MRP":91.88,"DisplayName":"Dewderm Cream 30 g","ProductName":"Dewderm Cream","ProductImage":"Dewderm-1582529869-10011987-1.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003930887,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":0,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":75.34,"EncodeProdId":"zbape5","CustomProductName":"","Brand":"A. Menarini India Pvt. Ltd.","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2027-10-31","Salts":{"NameSearch":"lactic acid + propylene glycol + urea","SaltStrengthRaw":"Lactic Acid 5%w\/w + Propylene Glycol 10%w\/w + Urea 10%w\/w","SaltSchedule":"","SaltStrength":"LACTICACID5WWPROPYLENEGLYCOL10WWUREA10WW","Id":3936,"Code":"SN03253","Name":"Lactic Acid + Propylene Glycol + Urea","SaltCategory":""},"MfgGroup":"A. Menarini India Pvt. Ltd."},{"OrderId":101003930887,"OrderType":"P","OrderDate":"2026-09-16 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":2089788,"ProductId":200554,"SltProdCategory":null,"SourceProductId":10029885,"IsPrescriptionUploaded":0,"PatientName":"Anindya Bhattacharya","PrescriptionOTC":"P","MRP":358.12,"DisplayName":"Momate S Oint 20 gm","ProductName":"Momate S","ProductImage":"","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003930887,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":293.66,"EncodeProdId":"qacqyg","CustomProductName":"","Brand":"Glenmark Pharmaceuticals Ltd.(m1)","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2029-04-30","Salts":{"NameSearch":"mometasone + salicylic acid","SaltStrengthRaw":"Mometasone 0.1%w\/w + Salicylic Acid 5%w\/w","SaltSchedule":"H","SaltStrength":"MOMETASONE0.1WWSALICYLICACID5WW","Id":1766,"Code":"SN1920","Name":"Mometasone + Salicylic Acid","SaltCategory":""},"MfgGroup":"Glenmark Pharmaceuticals Ltd.(M1)"}],"ItemListOFS":[]},{"MyFamilyId":810279,"PatientName":"Kabita Bhattacharya","LastOrderId":101003826006,"LastOrderLatestDate":"2026-09-03 00:00:00","ItemList":[{"OrderId":101003826006,"OrderType":"P","OrderDate":"2026-09-03 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":810279,"ProductId":176160,"SltProdCategory":null,"SourceProductId":10005719,"IsPrescriptionUploaded":0,"PatientName":"Kabita Bhattacharya","PrescriptionOTC":"P","MRP":275,"DisplayName":"Zerodol TH 4 mg Tablet (10 Tab)","ProductName":"Zerodol TH","ProductImage":"Zerodol-TH-1697266289-10005719-1.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003826006,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":225.5,"EncodeProdId":"mbddrh","CustomProductName":"","Brand":"Ipca Laboratories Ltd.(d)","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2029-06-30","Salts":{"NameSearch":"aceclofenac + thiocolchicoside","SaltStrengthRaw":"Aceclofenac 100mg + Thiocolchicoside 4mg","SaltSchedule":"H","SaltStrength":"ACECLOFENAC100MGTHIOCOLCHICOSIDE4MG","Id":1399,"Code":"SN01729","Name":"Aceclofenac + Thiocolchicoside","SaltCategory":""},"MfgGroup":"Ipca Laboratories Ltd.(D)"}],"ItemListOFS":[]},{"MyFamilyId":1245357,"PatientName":"Kakoli Bhattacharya","LastOrderId":101003712530,"LastOrderLatestDate":"2026-08-20 00:00:00","ItemList":[{"OrderId":101003712530,"OrderType":"P","OrderDate":"2026-08-20 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":1245357,"ProductId":262742,"SltProdCategory":null,"SourceProductId":10092129,"IsPrescriptionUploaded":0,"PatientName":"Kakoli Bhattacharya","PrescriptionOTC":"P","MRP":128,"DisplayName":"Naxdom 250 mg Tablet (15 Tab)","ProductName":"Naxdom","ProductImage":"Naxdom-1675069643-10092129-1.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003712530,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":104.96,"EncodeProdId":"ry93uny","CustomProductName":"","Brand":"Sun Pharma Laboratories Ltd.","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2029-09-30","Salts":{"NameSearch":"domperidone + naproxen","SaltStrengthRaw":"Domperidone 10mg + Naproxen 250mg","SaltSchedule":"H","SaltStrength":"DOMPERIDONE10MGNAPROXEN250MG","Id":2045,"Code":"SN02116","Name":"Domperidone + Naproxen","SaltCategory":""},"MfgGroup":"Sun Pharma Laboratories Ltd."}],"ItemListOFS":[]}],"otcHouseHoldList":[{"OrderId":101004138118,"OrderType":"O","OrderDate":"2026-10-12 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":800027,"ProductId":332875,"SltProdCategory":null,"SourceProductId":10160367,"IsPrescriptionUploaded":0,"PatientName":"","PrescriptionOTC":"O","MRP":140,"DisplayName":"Gas O Fast Active Jeera 100 g","ProductName":"Gas O Fast Active Jeera","ProductImage":"Gas-O-Fast-Active-Jeera-1763990443-10160367-a.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101004138118,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":22,"OfferPrice":109.2,"EncodeProdId":"trx2sy","CustomProductName":"","Brand":"Mankind Consumer Products Pvt. Ltd.","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2027-08-31","Salts":[],"MfgGroup":"Mankind Consumer Products Pvt. Ltd."},{"OrderId":101003496657,"OrderType":"O","OrderDate":"2026-07-23 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":800027,"ProductId":322459,"SltProdCategory":null,"SourceProductId":10151835,"IsPrescriptionUploaded":0,"PatientName":"","PrescriptionOTC":"O","MRP":60,"DisplayName":"Gas O Fast Active Jeera 6 x 5 g","ProductName":"Gas O Fast Active Jeera","ProductImage":"Gas-O-Fast-Active-Jeera-1695450235-10151835-1.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003496657,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":22,"OfferPrice":46.8,"EncodeProdId":"raum64c","CustomProductName":"","Brand":"Mankind Consumer Products Pvt. Ltd.","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2028-07-31","Salts":[],"MfgGroup":"Mankind Consumer Products Pvt. Ltd."}],"orderIDList":[{"OrderId":101004462120,"ItemList":[{"OrderId":101004462120,"OrderType":"P","OrderDate":"2026-11-23 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":1792179,"ProductId":328950,"SltProdCategory":null,"SourceProductId":10158323,"IsPrescriptionUploaded":0,"PatientName":"Anindya Bhattacharya","PrescriptionOTC":"P","MRP":302.71,"DisplayName":"Cilacar M 10\/50 Tablet (15 Tab)","ProductName":"Cilacar M","ProductImage":"Cilacar-M-1749619370-10158323-a.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101004462120,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":248.22,"EncodeProdId":"blf7js","CustomProductName":"","Brand":"J.b. Chemicals & Pharmaceuticals Ltd.(m)","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2028-06-30","Salts":{"NameSearch":"cilnidipine + metoprolol","SaltStrengthRaw":"Cilnidipine 10mg + Metoprolol 50mg","SaltSchedule":"H","SaltStrength":"CILNIDIPINE10MGMETOPROLOL50MG","Id":1362,"Code":"SN01692","Name":"Cilnidipine + Metoprolol","SaltCategory":""},"MfgGroup":"J.B. Chemicals & Pharmaceuticals Ltd.(M)"},{"OrderId":101004462120,"OrderType":"P","OrderDate":"2026-11-23 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":1792179,"ProductId":276116,"SltProdCategory":null,"SourceProductId":10105501,"IsPrescriptionUploaded":0,"PatientName":"Anindya Bhattacharya","PrescriptionOTC":"P","MRP":77.77,"DisplayName":"Tvs 10 mg Tablet (15 Tab)","ProductName":"Tvs","ProductImage":"Tvs-1668585861-10105501-1.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101004462120,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":63.77,"EncodeProdId":"rf95hlj","CustomProductName":"","Brand":"Shine Pharmaceuticals Limited","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2029-07-31","Salts":{"NameSearch":"atorvastatin","SaltStrengthRaw":"Atorvastatin 10mg","SaltSchedule":"H","SaltStrength":"ATORVASTATIN10MG","Id":598,"Code":"SN00620","Name":"Atorvastatin","SaltCategory":""},"MfgGroup":"Shine Pharmaceuticals Limited"}]},{"OrderId":101004138118,"ItemList":[{"OrderId":101004138118,"OrderType":"O","OrderDate":"2026-10-12 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":800027,"ProductId":332875,"SltProdCategory":null,"SourceProductId":10160367,"IsPrescriptionUploaded":0,"PatientName":"","PrescriptionOTC":"O","MRP":140,"DisplayName":"Gas O Fast Active Jeera 100 g","ProductName":"Gas O Fast Active Jeera","ProductImage":"Gas-O-Fast-Active-Jeera-1763990443-10160367-a.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101004138118,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":22,"OfferPrice":109.2,"EncodeProdId":"trx2sy","CustomProductName":"","Brand":"Mankind Consumer Products Pvt. Ltd.","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2027-08-31","Salts":[],"MfgGroup":"Mankind Consumer Products Pvt. Ltd."}]},{"OrderId":101003960144,"ItemList":[{"OrderId":101003960144,"OrderType":"P","OrderDate":"2026-09-21 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":1257942,"ProductId":200223,"SltProdCategory":null,"SourceProductId":10029554,"IsPrescriptionUploaded":0,"PatientName":"Shila Das","PrescriptionOTC":"P","MRP":216.72,"DisplayName":"Telma 40 mg Tablet (30 Tab)","ProductName":"Telma","ProductImage":"Telma-1778050200-10029554-a.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003960144,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":177.71,"EncodeProdId":"d3zefz","CustomProductName":"","Brand":"Glenmark Pharmaceuticals Ltd.(s)","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2029-02-28","Salts":{"NameSearch":"telmisartan","SaltStrengthRaw":"Telmisartan 40mg","SaltSchedule":"H","SaltStrength":"TELMISARTAN40MG","Id":540,"Code":"SN00562","Name":"Telmisartan","SaltCategory":""},"MfgGroup":"Glenmark Pharmaceuticals Ltd.(S)"}]},{"OrderId":101003930887,"ItemList":[{"OrderId":101003930887,"OrderType":"P","OrderDate":"2026-09-16 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":2089788,"ProductId":182356,"SltProdCategory":null,"SourceProductId":10011987,"IsPrescriptionUploaded":0,"PatientName":"Anindya Bhattacharya","PrescriptionOTC":"P","MRP":91.88,"DisplayName":"Dewderm Cream 30 g","ProductName":"Dewderm Cream","ProductImage":"Dewderm-1582529869-10011987-1.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003930887,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":0,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":75.34,"EncodeProdId":"zbape5","CustomProductName":"","Brand":"A. Menarini India Pvt. Ltd.","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2027-10-31","Salts":{"NameSearch":"lactic acid + propylene glycol + urea","SaltStrengthRaw":"Lactic Acid 5%w\/w + Propylene Glycol 10%w\/w + Urea 10%w\/w","SaltSchedule":"","SaltStrength":"LACTICACID5WWPROPYLENEGLYCOL10WWUREA10WW","Id":3936,"Code":"SN03253","Name":"Lactic Acid + Propylene Glycol + Urea","SaltCategory":""},"MfgGroup":"A. Menarini India Pvt. Ltd."},{"OrderId":101003930887,"OrderType":"P","OrderDate":"2026-09-16 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":2089788,"ProductId":200554,"SltProdCategory":null,"SourceProductId":10029885,"IsPrescriptionUploaded":0,"PatientName":"Anindya Bhattacharya","PrescriptionOTC":"P","MRP":358.12,"DisplayName":"Momate S Oint 20 gm","ProductName":"Momate S","ProductImage":"","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003930887,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":293.66,"EncodeProdId":"qacqyg","CustomProductName":"","Brand":"Glenmark Pharmaceuticals Ltd.(m1)","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2029-04-30","Salts":{"NameSearch":"mometasone + salicylic acid","SaltStrengthRaw":"Mometasone 0.1%w\/w + Salicylic Acid 5%w\/w","SaltSchedule":"H","SaltStrength":"MOMETASONE0.1WWSALICYLICACID5WW","Id":1766,"Code":"SN1920","Name":"Mometasone + Salicylic Acid","SaltCategory":""},"MfgGroup":"Glenmark Pharmaceuticals Ltd.(M1)"},{"OrderId":101003930887,"OrderType":"P","OrderDate":"2026-09-16 00:00:00","CustUserId":800027,"ItemQuantity":2,"MyFamilyId":2089788,"ProductId":251757,"SltProdCategory":null,"SourceProductId":10081147,"IsPrescriptionUploaded":0,"PatientName":"Anindya Bhattacharya","PrescriptionOTC":"P","MRP":171,"DisplayName":"Dazit 5 mg Tablet (15 Tab)","ProductName":"Dazit","ProductImage":"Dazit-1663317980-10081147-1.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003930887,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":140.22,"EncodeProdId":"yj9425","CustomProductName":"","Brand":"Sun Pharmaceutical Industries Ltd.","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2028-07-31","Salts":{"NameSearch":"desloratadine","SaltStrengthRaw":"Desloratadine 5mg","SaltSchedule":"H","SaltStrength":"DESLORATADINE5MG","Id":5,"Code":"SN00005","Name":"Desloratadine","SaltCategory":""},"MfgGroup":"Sun Pharmaceutical Industries Ltd."}]},{"OrderId":101003826006,"ItemList":[{"OrderId":101003826006,"OrderType":"P","OrderDate":"2026-09-03 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":810279,"ProductId":176160,"SltProdCategory":null,"SourceProductId":10005719,"IsPrescriptionUploaded":0,"PatientName":"Kabita Bhattacharya","PrescriptionOTC":"P","MRP":275,"DisplayName":"Zerodol TH 4 mg Tablet (10 Tab)","ProductName":"Zerodol TH","ProductImage":"Zerodol-TH-1697266289-10005719-1.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003826006,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":225.5,"EncodeProdId":"mbddrh","CustomProductName":"","Brand":"Ipca Laboratories Ltd.(d)","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2029-06-30","Salts":{"NameSearch":"aceclofenac + thiocolchicoside","SaltStrengthRaw":"Aceclofenac 100mg + Thiocolchicoside 4mg","SaltSchedule":"H","SaltStrength":"ACECLOFENAC100MGTHIOCOLCHICOSIDE4MG","Id":1399,"Code":"SN01729","Name":"Aceclofenac + Thiocolchicoside","SaltCategory":""},"MfgGroup":"Ipca Laboratories Ltd.(D)"}]},{"OrderId":101003825581,"ItemList":[{"OrderId":101003825581,"OrderType":"P","OrderDate":"2026-09-03 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":1792179,"ProductId":254821,"SltProdCategory":null,"SourceProductId":10084210,"IsPrescriptionUploaded":0,"PatientName":"Anindya Bhattacharya","PrescriptionOTC":"P","MRP":95.62,"DisplayName":"Dapaone M 5 mg\/500 mg Tablet (10 Tab)","ProductName":"Dapaone M","ProductImage":"","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003825581,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":78.41,"EncodeProdId":"tp7fuh","CustomProductName":"","Brand":"Msn Laboratories Private Limited","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2028-09-30","Salts":{"NameSearch":"dapagliflozin + metformin","SaltStrengthRaw":"Dapagliflozin 5mg + Metformin 500mg","SaltSchedule":"G","SaltStrength":"DAPAGLIFLOZIN5MGMETFORMIN500MG","Id":3137,"Code":"SN02736","Name":"Dapagliflozin + Metformin","SaltCategory":""},"MfgGroup":"Msn Laboratories Private Limited"}]},{"OrderId":101003765398,"ItemList":[{"OrderId":101003765398,"OrderType":"P","OrderDate":"2026-08-27 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":1257942,"ProductId":176160,"SltProdCategory":null,"SourceProductId":10005719,"IsPrescriptionUploaded":0,"PatientName":"Shila Das","PrescriptionOTC":"P","MRP":275,"DisplayName":"Zerodol TH 4 mg Tablet (10 Tab)","ProductName":"Zerodol TH","ProductImage":"Zerodol-TH-1697266289-10005719-1.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003765398,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":225.5,"EncodeProdId":"mbddrh","CustomProductName":"","Brand":"Ipca Laboratories Ltd.(d)","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2029-06-30","Salts":{"NameSearch":"aceclofenac + thiocolchicoside","SaltStrengthRaw":"Aceclofenac 100mg + Thiocolchicoside 4mg","SaltSchedule":"H","SaltStrength":"ACECLOFENAC100MGTHIOCOLCHICOSIDE4MG","Id":1399,"Code":"SN01729","Name":"Aceclofenac + Thiocolchicoside","SaltCategory":""},"MfgGroup":"Ipca Laboratories Ltd.(D)"},{"OrderId":101003765398,"OrderType":"P","OrderDate":"2026-08-27 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":1257942,"ProductId":226618,"SltProdCategory":null,"SourceProductId":10056010,"IsPrescriptionUploaded":0,"PatientName":"Shila Das","PrescriptionOTC":"P","MRP":350,"DisplayName":"Nanofast 4X 30 ml Solution","ProductName":"Nanofast 4X","ProductImage":"","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003765398,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":0,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":287,"EncodeProdId":"j5fdl9","CustomProductName":"","Brand":"Pharmed Limited","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2028-07-31","Salts":{"NameSearch":"diclofenac","SaltStrengthRaw":"Diclofenac Diethylamine 4.64%w\/v + Absolute Alcohol 10%v\/v","SaltSchedule":"H","SaltStrength":"ABSOLUTEALCOHOL10VVDICLOFENACDIETHYLAMINE4.64WV","Id":609,"Code":"SN00631","Name":"Diclofenac","SaltCategory":""},"MfgGroup":"Pharmed Limited"}]},{"OrderId":101003712530,"ItemList":[{"OrderId":101003712530,"OrderType":"P","OrderDate":"2026-08-20 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":1245357,"ProductId":262742,"SltProdCategory":null,"SourceProductId":10092129,"IsPrescriptionUploaded":0,"PatientName":"Kakoli Bhattacharya","PrescriptionOTC":"P","MRP":128,"DisplayName":"Naxdom 250 mg Tablet (15 Tab)","ProductName":"Naxdom","ProductImage":"Naxdom-1675069643-10092129-1.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003712530,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":104.96,"EncodeProdId":"ry93uny","CustomProductName":"","Brand":"Sun Pharma Laboratories Ltd.","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2029-09-30","Salts":{"NameSearch":"domperidone + naproxen","SaltStrengthRaw":"Domperidone 10mg + Naproxen 250mg","SaltSchedule":"H","SaltStrength":"DOMPERIDONE10MGNAPROXEN250MG","Id":2045,"Code":"SN02116","Name":"Domperidone + Naproxen","SaltCategory":""},"MfgGroup":"Sun Pharma Laboratories Ltd."}]},{"OrderId":101003496657,"ItemList":[{"OrderId":101003496657,"OrderType":"O","OrderDate":"2026-07-23 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":800027,"ProductId":322459,"SltProdCategory":null,"SourceProductId":10151835,"IsPrescriptionUploaded":0,"PatientName":"","PrescriptionOTC":"O","MRP":60,"DisplayName":"Gas O Fast Active Jeera 6 x 5 g","ProductName":"Gas O Fast Active Jeera","ProductImage":"Gas-O-Fast-Active-Jeera-1695450235-10151835-1.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003496657,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":22,"OfferPrice":46.8,"EncodeProdId":"raum64c","CustomProductName":"","Brand":"Mankind Consumer Products Pvt. Ltd.","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2028-07-31","Salts":[],"MfgGroup":"Mankind Consumer Products Pvt. Ltd."}]}],"ProductList":[{"OrderId":101004462120,"OrderType":"P","OrderDate":"2026-11-23 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":1792179,"ProductId":328950,"SltProdCategory":null,"SourceProductId":10158323,"IsPrescriptionUploaded":0,"PatientName":"Anindya Bhattacharya","PrescriptionOTC":"P","MRP":302.71,"DisplayName":"Cilacar M 10\/50 Tablet (15 Tab)","ProductName":"Cilacar M","ProductImage":"Cilacar-M-1749619370-10158323-a.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101004462120,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":248.22,"EncodeProdId":"blf7js","CustomProductName":"","Brand":"J.b. Chemicals & Pharmaceuticals Ltd.(m)","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2028-06-30","Salts":{"NameSearch":"cilnidipine + metoprolol","SaltStrengthRaw":"Cilnidipine 10mg + Metoprolol 50mg","SaltSchedule":"H","SaltStrength":"CILNIDIPINE10MGMETOPROLOL50MG","Id":1362,"Code":"SN01692","Name":"Cilnidipine + Metoprolol","SaltCategory":""},"MfgGroup":"J.B. Chemicals & Pharmaceuticals Ltd.(M)"},{"OrderId":101004462120,"OrderType":"P","OrderDate":"2026-11-23 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":1792179,"ProductId":276116,"SltProdCategory":null,"SourceProductId":10105501,"IsPrescriptionUploaded":0,"PatientName":"Anindya Bhattacharya","PrescriptionOTC":"P","MRP":77.77,"DisplayName":"Tvs 10 mg Tablet (15 Tab)","ProductName":"Tvs","ProductImage":"Tvs-1668585861-10105501-1.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101004462120,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":63.77,"EncodeProdId":"rf95hlj","CustomProductName":"","Brand":"Shine Pharmaceuticals Limited","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2029-07-31","Salts":{"NameSearch":"atorvastatin","SaltStrengthRaw":"Atorvastatin 10mg","SaltSchedule":"H","SaltStrength":"ATORVASTATIN10MG","Id":598,"Code":"SN00620","Name":"Atorvastatin","SaltCategory":""},"MfgGroup":"Shine Pharmaceuticals Limited"},{"OrderId":101003960144,"OrderType":"P","OrderDate":"2026-09-21 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":1257942,"ProductId":200223,"SltProdCategory":null,"SourceProductId":10029554,"IsPrescriptionUploaded":0,"PatientName":"Shila Das","PrescriptionOTC":"P","MRP":216.72,"DisplayName":"Telma 40 mg Tablet (30 Tab)","ProductName":"Telma","ProductImage":"Telma-1778050200-10029554-a.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003960144,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":177.71,"EncodeProdId":"d3zefz","CustomProductName":"","Brand":"Glenmark Pharmaceuticals Ltd.(s)","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2029-02-28","Salts":{"NameSearch":"telmisartan","SaltStrengthRaw":"Telmisartan 40mg","SaltSchedule":"H","SaltStrength":"TELMISARTAN40MG","Id":540,"Code":"SN00562","Name":"Telmisartan","SaltCategory":""},"MfgGroup":"Glenmark Pharmaceuticals Ltd.(S)"},{"OrderId":101003930887,"OrderType":"P","OrderDate":"2026-09-16 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":2089788,"ProductId":182356,"SltProdCategory":null,"SourceProductId":10011987,"IsPrescriptionUploaded":0,"PatientName":"Anindya Bhattacharya","PrescriptionOTC":"P","MRP":91.88,"DisplayName":"Dewderm Cream 30 g","ProductName":"Dewderm Cream","ProductImage":"Dewderm-1582529869-10011987-1.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003930887,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":0,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":75.34,"EncodeProdId":"zbape5","CustomProductName":"","Brand":"A. Menarini India Pvt. Ltd.","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2027-10-31","Salts":{"NameSearch":"lactic acid + propylene glycol + urea","SaltStrengthRaw":"Lactic Acid 5%w\/w + Propylene Glycol 10%w\/w + Urea 10%w\/w","SaltSchedule":"","SaltStrength":"LACTICACID5WWPROPYLENEGLYCOL10WWUREA10WW","Id":3936,"Code":"SN03253","Name":"Lactic Acid + Propylene Glycol + Urea","SaltCategory":""},"MfgGroup":"A. Menarini India Pvt. Ltd."},{"OrderId":101003930887,"OrderType":"P","OrderDate":"2026-09-16 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":2089788,"ProductId":200554,"SltProdCategory":null,"SourceProductId":10029885,"IsPrescriptionUploaded":0,"PatientName":"Anindya Bhattacharya","PrescriptionOTC":"P","MRP":358.12,"DisplayName":"Momate S Oint 20 gm","ProductName":"Momate S","ProductImage":"","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003930887,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":293.66,"EncodeProdId":"qacqyg","CustomProductName":"","Brand":"Glenmark Pharmaceuticals Ltd.(m1)","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2029-04-30","Salts":{"NameSearch":"mometasone + salicylic acid","SaltStrengthRaw":"Mometasone 0.1%w\/w + Salicylic Acid 5%w\/w","SaltSchedule":"H","SaltStrength":"MOMETASONE0.1WWSALICYLICACID5WW","Id":1766,"Code":"SN1920","Name":"Mometasone + Salicylic Acid","SaltCategory":""},"MfgGroup":"Glenmark Pharmaceuticals Ltd.(M1)"},{"OrderId":101003930887,"OrderType":"P","OrderDate":"2026-09-16 00:00:00","CustUserId":800027,"ItemQuantity":2,"MyFamilyId":2089788,"ProductId":251757,"SltProdCategory":null,"SourceProductId":10081147,"IsPrescriptionUploaded":0,"PatientName":"Anindya Bhattacharya","PrescriptionOTC":"P","MRP":171,"DisplayName":"Dazit 5 mg Tablet (15 Tab)","ProductName":"Dazit","ProductImage":"Dazit-1663317980-10081147-1.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003930887,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":140.22,"EncodeProdId":"yj9425","CustomProductName":"","Brand":"Sun Pharmaceutical Industries Ltd.","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2028-07-31","Salts":{"NameSearch":"desloratadine","SaltStrengthRaw":"Desloratadine 5mg","SaltSchedule":"H","SaltStrength":"DESLORATADINE5MG","Id":5,"Code":"SN00005","Name":"Desloratadine","SaltCategory":""},"MfgGroup":"Sun Pharmaceutical Industries Ltd."},{"OrderId":101003826006,"OrderType":"P","OrderDate":"2026-09-03 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":810279,"ProductId":176160,"SltProdCategory":null,"SourceProductId":10005719,"IsPrescriptionUploaded":0,"PatientName":"Kabita Bhattacharya","PrescriptionOTC":"P","MRP":275,"DisplayName":"Zerodol TH 4 mg Tablet (10 Tab)","ProductName":"Zerodol TH","ProductImage":"Zerodol-TH-1697266289-10005719-1.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003826006,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":225.5,"EncodeProdId":"mbddrh","CustomProductName":"","Brand":"Ipca Laboratories Ltd.(d)","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2029-06-30","Salts":{"NameSearch":"aceclofenac + thiocolchicoside","SaltStrengthRaw":"Aceclofenac 100mg + Thiocolchicoside 4mg","SaltSchedule":"H","SaltStrength":"ACECLOFENAC100MGTHIOCOLCHICOSIDE4MG","Id":1399,"Code":"SN01729","Name":"Aceclofenac + Thiocolchicoside","SaltCategory":""},"MfgGroup":"Ipca Laboratories Ltd.(D)"},{"OrderId":101003825581,"OrderType":"P","OrderDate":"2026-09-03 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":1792179,"ProductId":254821,"SltProdCategory":null,"SourceProductId":10084210,"IsPrescriptionUploaded":0,"PatientName":"Anindya Bhattacharya","PrescriptionOTC":"P","MRP":95.62,"DisplayName":"Dapaone M 5 mg\/500 mg Tablet (10 Tab)","ProductName":"Dapaone M","ProductImage":"","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003825581,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":78.41,"EncodeProdId":"tp7fuh","CustomProductName":"","Brand":"Msn Laboratories Private Limited","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2028-09-30","Salts":{"NameSearch":"dapagliflozin + metformin","SaltStrengthRaw":"Dapagliflozin 5mg + Metformin 500mg","SaltSchedule":"G","SaltStrength":"DAPAGLIFLOZIN5MGMETFORMIN500MG","Id":3137,"Code":"SN02736","Name":"Dapagliflozin + Metformin","SaltCategory":""},"MfgGroup":"Msn Laboratories Private Limited"},{"OrderId":101003765398,"OrderType":"P","OrderDate":"2026-08-27 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":1257942,"ProductId":226618,"SltProdCategory":null,"SourceProductId":10056010,"IsPrescriptionUploaded":0,"PatientName":"Shila Das","PrescriptionOTC":"P","MRP":350,"DisplayName":"Nanofast 4X 30 ml Solution","ProductName":"Nanofast 4X","ProductImage":"","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003765398,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":0,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":287,"EncodeProdId":"j5fdl9","CustomProductName":"","Brand":"Pharmed Limited","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2028-07-31","Salts":{"NameSearch":"diclofenac","SaltStrengthRaw":"Diclofenac Diethylamine 4.64%w\/v + Absolute Alcohol 10%v\/v","SaltSchedule":"H","SaltStrength":"ABSOLUTEALCOHOL10VVDICLOFENACDIETHYLAMINE4.64WV","Id":609,"Code":"SN00631","Name":"Diclofenac","SaltCategory":""},"MfgGroup":"Pharmed Limited"},{"OrderId":101003712530,"OrderType":"P","OrderDate":"2026-08-20 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":1245357,"ProductId":262742,"SltProdCategory":null,"SourceProductId":10092129,"IsPrescriptionUploaded":0,"PatientName":"Kakoli Bhattacharya","PrescriptionOTC":"P","MRP":128,"DisplayName":"Naxdom 250 mg Tablet (15 Tab)","ProductName":"Naxdom","ProductImage":"Naxdom-1675069643-10092129-1.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003712530,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":18,"OfferPrice":104.96,"EncodeProdId":"ry93uny","CustomProductName":"","Brand":"Sun Pharma Laboratories Ltd.","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2029-09-30","Salts":{"NameSearch":"domperidone + naproxen","SaltStrengthRaw":"Domperidone 10mg + Naproxen 250mg","SaltSchedule":"H","SaltStrength":"DOMPERIDONE10MGNAPROXEN250MG","Id":2045,"Code":"SN02116","Name":"Domperidone + Naproxen","SaltCategory":""},"MfgGroup":"Sun Pharma Laboratories Ltd."},{"OrderId":101004138118,"OrderType":"O","OrderDate":"2026-10-12 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":800027,"ProductId":332875,"SltProdCategory":null,"SourceProductId":10160367,"IsPrescriptionUploaded":0,"PatientName":"","PrescriptionOTC":"O","MRP":140,"DisplayName":"Gas O Fast Active Jeera 100 g","ProductName":"Gas O Fast Active Jeera","ProductImage":"Gas-O-Fast-Active-Jeera-1763990443-10160367-a.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101004138118,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":22,"OfferPrice":109.2,"EncodeProdId":"trx2sy","CustomProductName":"","Brand":"Mankind Consumer Products Pvt. Ltd.","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2027-08-31","Salts":[],"MfgGroup":"Mankind Consumer Products Pvt. Ltd."},{"OrderId":101003496657,"OrderType":"O","OrderDate":"2026-07-23 00:00:00","CustUserId":800027,"ItemQuantity":1,"MyFamilyId":800027,"ProductId":322459,"SltProdCategory":null,"SourceProductId":10151835,"IsPrescriptionUploaded":0,"PatientName":"","PrescriptionOTC":"O","MRP":60,"DisplayName":"Gas O Fast Active Jeera 6 x 5 g","ProductName":"Gas O Fast Active Jeera","ProductImage":"Gas-O-Fast-Active-Jeera-1695450235-10151835-1.jpg","DosageAlert":0,"DosageRestriction":0,"RefOrderId":101003496657,"ProductStatus":"C","IsGiftableProduct":0,"IsCourierable":1,"IsOutOfStock":"N","DiscountPercent":22,"OfferPrice":46.8,"EncodeProdId":"raum64c","CustomProductName":"","Brand":"Mankind Consumer Products Pvt. Ltd.","LastMRP":null,"AvgRating":0,"NumRating":0,"ExpiryDate":"2028-07-31","Salts":[],"MfgGroup":"Mankind Consumer Products Pvt. Ltd."}]},"message":null,"response_code":0};
      console.log("buyAgainList",res);
      if(res && res['response_code']==0){
        // needs to query each product to find their type for loyalty balance purpose
        let productList:any = res.data.ProductList;
        console.log("productList",productList);
        let productIds:any = productList.map((item:any)=>{
          return item.ProductId
        }).join("|");
        console.log("productIds",productIds);
        let url = `product_find?product_id=${productIds}&wh=${this.authService.WHId}&token=${this.authService.Token}&panindia=${this.authService.IsPanIndia}&pincode=${this.authService.PinCode}`
        this.authService.getProductDetails(url).subscribe((response: any) => {
          console.log("getProductDetails",response);
          if(response.items.length > 0){
            const enriched = this.addProductFlagsToOrder(res,response.items,this.loyaltyConfig);
            console.log("buyAgainList enriched",enriched);
            // console.log('loyalty',this.authService.LoyaltyConfigData);
            this.buyAgainList.push(enriched);
          }
          else{
            this.buyAgainList.push(res);
          }
        })
        
        //end
        
        this.isResp = true;
        this.spinner.hide();
      }else{
        this.isResp = true;
        this.spinner.hide();
      }
    })
  }

  showTab(tab: any){
    this.selectedTab = tab;
  }

  addProductFlagsToOrder_bkp(order: any, masterProducts: any[]): any {
  const masterById = new Map<string, any>(
    masterProducts.map(p => [String(p.ProductId), p])
  );

  const enrichItem = (item: any) => {
    const master = masterById.get(String(item.ProductId));
    if (!master) return item;

    return {
      ...item,
      IsOwnProduct: master.IsOwnProduct,
      IsGenericNew: master.IsGenericNew
    };
  };

  const data = order.data;

  return {
    ...order,
    data: {
      ...data,
      PatientmedorderList: data.PatientmedorderList.map((pat: any) => ({
        ...pat,
        ItemList: pat.ItemList.map(enrichItem)
      })),
      orderIDList: data.orderIDList.map((o: any) => ({
        ...o,
        ItemList: o.ItemList.map(enrichItem)
      })),
      ProductList: data.ProductList.map(enrichItem)
    }
  };
  }

  addProductFlagsToOrder(order: any, masterProducts: any, loyaltyConfig: any): any {
    const masterArray: any[] = Array.isArray(masterProducts)
      ? masterProducts
      : Array.isArray(masterProducts?.data)
        ? masterProducts.data
        : [];

    if (masterArray.length === 0) {
      console.warn('addProductFlagsToOrder: master product list is empty or invalid', masterProducts);
      return order;
    }

    const masterById = new Map<string, any>(
      masterArray.map((p): [string, any] => [String(p.ProductId), p])
    );

    // API values may be booleans, 0/1, or strings
    const isTrue = (v: any): boolean => v === true || v === 1 || v === '1' || v === 'true';

    // Numeric values may come as strings
    const toNum = (v: any): number => {
      const n = parseFloat(v);
      return isNaN(n) ? 0 : n;
    };

    // Priority: own product -> generic -> branded (P) -> OTC
    // const getPercentage = (master: any, item: any): number => {
    //   if (isTrue(master.IsOwnProduct)) {
    //     return toNum(loyaltyConfig.jito_percentage);
    //   }
    //   if (isTrue(master.IsGenericNew)) {
    //     return toNum(loyaltyConfig.gereric_percentage); // key spelled as in the API
    //   }
    //   if (item.PrescriptionOTC === 'P') {
    //     return toNum(loyaltyConfig.branded_percentage);
    //   }
    //   return toNum(loyaltyConfig.otc_percentage);
    // };

    // Use OfferPrice; fall back to MRP if OfferPrice is null, undefined, or empty
    // const getBasePrice = (item: any): number => {
    //   const hasOffer = item.OfferPrice !== null && item.OfferPrice !== undefined && item.OfferPrice !== '';
    //   return toNum(hasOffer ? item.OfferPrice : item.MRP);
    // };

    const enrichItem = (item: any) => {
      const master = masterById.get(String(item.ProductId));
      if (!master) return item;

      // const percentage = getPercentage(master, item);
      // const basePrice = getBasePrice(item);
      // const pointValue = toNum(loyaltyConfig.point_value);

      // points = price × percentage / 100 × point value, rounded to 2 decimals
      // const loyaltyPoints = Math.round((basePrice * percentage / 100) * pointValue * 100) / 100;
      // const loyaltyPoints = Math.round((basePrice * percentage)/100)

      return {
        ...item,
        IsOwnProduct: master.IsOwnProduct,
        IsGenericNew: master.IsGenericNew,
        // LoyaltyPointValue: loyaltyPoints
      };
    };

    const data = order.data;

    return {
      ...order,
      data: {
        ...data,
        PatientmedorderList: data.PatientmedorderList.map((pat: any) => ({
          ...pat,
          ItemList: pat.ItemList.map(enrichItem)
        })),
        orderIDList: data.orderIDList.map((o: any) => ({
          ...o,
          ItemList: o.ItemList.map(enrichItem)
        })),
        ProductList: data.ProductList.map(enrichItem)
      }
    };
  }

  // proceed_buyAgain_bkp_040626(evnt: any){
  //   let reorderItems : any = evnt;
  //   // console.log('checkout', reorderItems);
  //   // debugger
  //   this.spinner.show();
  //   this.dbService.clear('cartItems').subscribe((res: any) => {
  //     // console.log(res);
  //     if (res == true) {
  //       reorderItems.forEach((productObj: any) => {

  //         let productId = productObj.ProductId;
  //         let LotId = 0;
  //         let CPId = 0;

  //         let tmp = {
  //           id: productId + '_' + CPId + '_' + LotId,
  //           ProductId: parseInt(productId),
  //           ProductName: productObj.DisplayName,
  //           CustProductName: '',
  //           InteractiveHealthProfileId: '',
  //           DosageRestriction: productObj.DosageRestriction,
  //           OfferPrice: productObj.OfferPrice,
  //           ProductCount: productObj.addedQty,
  //           ItemVal: productObj.OfferPrice,
  //           SSCurrencyValue: ".00",
  //           Iscourierable: productObj.IsCourierable,
  //           ProductImage: productObj.ProductImage,
  //           ProductPrice: productObj.MRP,
  //           // IsGiftProduct: productObj[this.getKeyIndex("IsGiftableProduct")],
  //           PrescriptionOTC: productObj.PrescriptionOTC,
  //           WarehouseId: this.authService.WHId,
  //           CPId: 0,
  //           MyFamilyId: 0,
  //           PKLotId: LotId,
  //           MfgGroup: productObj.MfgGroup,
  //           ExpiryDate: productObj.ExpiryDate,
  //           ProductInteractiveModule: '',
  //           ProductInteractiveSubModule: '',
  //           IsNonReturnable: '',
  //           RefOrderId: productObj.RefOrderId,
  //           Brand: productObj.Brand,
  //           DiscountPercent: productObj.DiscountPercent
  //         };

  //         this.dbService.add('cartItems', tmp).subscribe((res: any) => {
  //           // console.log('Record added successfully.', res);
  //         });

  //       });
  //       let d: Date = new Date();
  //       this.cookieService.set('cartsynch', '0', d.getTime() + 86400 * 30, '/');
  //       window.location.href=this.CommonService.baseurl +"customercart";
  //     }else{
  //       this.spinner.hide();
  //       alert('something went wrong')
  //     }
  //   })
  // }

  proceed_buyAgain(evnt: any) {
    // debugger;
    let reorderItems: any = evnt;
    console.log('reorderItems', reorderItems);
    console.log('indexDB', this.dbService);

    this.spinner.show();

    // Build all upsert observables
    const upsertObservables = reorderItems.map((productObj: any) => {
      let productId = productObj.ProductId;
      let LotId = 0;
      let CPId = 0;

      const tmp = {
        id: productId + '_' + CPId + '_' + LotId,
        ProductId: parseInt(productId),
        ProductName: productObj.DisplayName,
        CustProductName: '',
        InteractiveHealthProfileId: '',
        DosageRestriction: productObj.DosageRestriction,
        OfferPrice: productObj.OfferPrice,
        ProductCount: productObj.addedQty,
        ItemVal: productObj.OfferPrice,
        SSCurrencyValue: ".00",
        Iscourierable: productObj.IsCourierable,
        ProductImage: productObj.ProductImage,
        ProductPrice: productObj.MRP,
        PrescriptionOTC: productObj.PrescriptionOTC,
        WarehouseId: this.authService.WHId,
        CPId: 0,
        MyFamilyId: 0,
        PKLotId: LotId,
        MfgGroup: productObj.MfgGroup,
        ExpiryDate: productObj.ExpiryDate,
        ProductInteractiveModule: '',
        ProductInteractiveSubModule: '',
        IsNonReturnable: '',
        RefOrderId: productObj.RefOrderId,
        Brand: productObj.Brand,
        DiscountPercent: productObj.DiscountPercent
      };

      // For each product: check if exists → update or add
      return this.dbService.getByIndex<any>('cartItems', 'ProductId_idx', parseInt(productId))
        .pipe(
          switchMap((existingItem: any) => {
            if (existingItem) {
              //  Product exists → update, preserve IDB primary key
              const updatedItem = {
                ...existingItem,   // keep existing fields + IDB key
                ...tmp,            // overwrite with new Buy Again values
                id: existingItem.id  // preserve primary key (autoIncrement id)
              };
              console.log('Updating existing cart item:', updatedItem);
              return this.dbService.update<any>('cartItems', updatedItem);
            } else {
              // Product not in cart → add fresh
              console.log('Adding new cart item:', tmp);
              return this.dbService.add<any>('cartItems', tmp);
            }
          }),
          catchError((err) => {
            console.error('Upsert failed for ProductId:', productId, err);
            return of(null); // don't break forkJoin if one fails
          })
        );
    });

    // Wait for ALL upserts to complete, then redirect
    forkJoin(upsertObservables).subscribe({
      next: (results: any) => {
        console.log('All cart items processed:', results);
        let d: Date = new Date();
        this.cookieService.set('cartsynch', '0', d.getTime() + 86400 * 30, '/');
        window.location.href = this.CommonService.baseurl + "customercart";
      },
      error: (err) => {
        console.error('Cart update failed:', err);
        this.spinner.hide();
        alert('Something went wrong');
      }
    });
  }

}