```mermaid
flowchart TD
  A(["ngOnInit"]) --> B["isLoggedIn from cookie"]

  %% Search input
  C(["onSearchChange(evnt)"]) --> D{"length > 2?"}
  D -- No --> D1["clear ProductList, searchProducts<br/>searchResult = false"]
  D -- Yes --> E["reset pageNo, totalcount<br/>searchTxt = str<br/>trackEvent Product Searched"]
  E --> F["searchLoading = true, searchResult = true<br/>clear searchProducts"]
  F --> G["debounce 500ms"]
  G --> H(["searchV2"])

  %% Tab discovery
  H --> I["build search URL (searchTab)<br/>pincode, panindia, wh, token, mtype=1"]
  I --> J["getSearchData"]
  J --> K{"response received?"}
  K -- Yes --> L["collect keys where tab_display.display == 1<br/>move 'medicine' to front"]
  L --> M{"tabs found?"}
  M -- Yes --> N(["setSearcType(tabList[0])"])
  M -- No --> M1["searchLoading = false"]

  %% Tab selection
  N --> O{"tab type"}
  O -- medicine --> P["searchType = P<br/>getAllRecord (load cartItems)<br/>doneTyping"]
  O -- household --> Q["searchType = O<br/>getAllRecord<br/>doneTyping"]
  O -- labservice --> R["searchType = L<br/>getLabRecord<br/>getLabTests"]
  O -- "doctor / article" --> S["searchType = D or A<br/>(no fetch in this component)"]
  O -- other --> T["searchType = ''"]

  %% Product search
  P --> U(["doneTyping"])
  Q --> U
  U --> V["build search URL (searchUrl)<br/>ptype, mtype, wh, token, page, size"]
  V --> W["getSearchData"]
  W --> X{"products.length > 0?"}
  X -- No --> X1["ProductList = []<br/>searchLoading = false"]
  X -- Yes --> Y["push isAdded, addedQty, showRefPrd into keys<br/>set ProductList, ProductListKey, totalcount<br/>resolve key indexes"]
  Y --> Z["for each product"]
  Z --> AA["push extra slot<br/>reset addedQty, showRefPrd<br/>mark isExisting and addedQty from addedInCart"]
  AA --> AB{"status D, or C with OutOfStock Y,<br/>and RefProductDetails present?"}
  AB -- Yes --> AC{"ref in stock and status C?"}
  AC -- Yes --> AD["showRefPrd = 1<br/>set ref addedQty from cart<br/>clear substitutes"]
  AC -- No --> AE{"substitutes and IsDisplayGenericProduct == 1?"}
  AB -- No --> AF{"substitutes and IsDisplayGenericProduct == 1?"}
  AE -- Yes --> AG["setSubProduct, cap at MaxgenericProductList"]
  AF -- Yes --> AG
  AE -- No --> AH["push to searchProducts<br/>searchLoading = false"]
  AF -- No --> AH
  AD --> AH
  AG --> AH

  %% Lab tests
  R --> AI(["getLabTests"])
  AI --> AJ["build labsearch URL"]
  AJ --> AK["getSearchData"]
  AK --> AL{"items.length > 0?"}
  AL -- Yes --> AM["mark IsAdded for items already in LabTests<br/>(non-package entries only)"]
  AM --> AN["push to searchProducts"]
  AL -- No --> AO["ProductList = []<br/>searchLoading = false"]

  %% Substitutes
  AP(["setSubProduct(mainobj)"]) --> AQ["for each substitute:<br/>reset savingsPercent, isExisting, addedQty, pricePerUnit<br/>mark from addedInCart"]
  AQ --> AR{"MRP > 0 and sizes > 0?"}
  AR -- Yes --> AS{"main price > 0?"}
  AS -- Yes --> AT{"savings >= GenericMinPercentage?"}
  AT -- Yes --> AU["savingsPercent set, push to list"]
  AT -- No --> AV["skip"]
  AS -- No --> AU
  AR -- No --> AV
  AU --> AW["sort by savingsPercent then price<br/>(SortOnSaving == Y) or DisplaySeq"]
  AV --> AW

  %% Add to cart
  AX(["addToCart(productObj, qty)"]) --> AY["build tmp cart item"]
  AY --> AZ["dbService.add cartItems"]
  AZ --> BA["emit newItemEvent, sendClickEvent<br/>AClicked, getAllRecord, updateSearchList"]
  AZ --> BB["trackEvent Product Added To Cart"]

  %% Quantity updates
  BC(["cartAddPlus / cartAddMinus"]) --> BD["read item by key"]
  BD --> BE{"plus: within DosageRestriction?<br/>minus: qty > 1?"}
  BE -- Yes --> BF(["updateById"])
  BE -- "No, plus" --> BG["alertMsg = max quantity<br/>open headerModal"]
  BE -- "No, minus" --> BH(["deleteById"])

  BF --> BI["dbService.update"]
  BI --> BJ["getAllRecord, sendClickEvent, AClicked<br/>updateSearchList"]

  BH --> BK["find item in addedInCart<br/>dbService.deleteByKey"]
  BK --> BL["trackEvent Product Removed From Cart"]
  BK --> BM{"deleted?"}
  BM -- Yes --> BN["getAllRecord, sendClickEvent, AClicked<br/>clear addedQty in searchProducts<br/>emit newItemEvent"]

  %% Variants and substitutes (cart actions)
  BO(["replaceAlternative(altr, mainProd)"]) --> BP["alteQty = ceil(qty × size / alt size)"]
  BP --> BQ(["addAlternative"])
  BQ --> BR["dbService.add cartItems<br/>(then sync lists)"]
  BP --> BS(["deleteById(mainProd ProductId)"])

  BT(["addVarient / varientAddPlus / varientAddMinus"]) --> BU["same cart add, update, delete rules<br/>as main product"]

  %% Lab test actions
  BV(["addLabTest(productObj)"]) --> BW{"already in LabTests?<br/>(package or single rules)"}
  BW -- Yes --> BX["alertMsg set<br/>open headerModal"]
  BW -- No --> BY["add package and its services<br/>to LabTests"]
  BY --> BZ["updateLabTestList, addLabWebEngage"]
  BX -.-> BX1["no add"]

  CA(["deleteLabTest(productObj)"]) --> CB["deleteByKey LabTests"]
  CB --> CC{"deleted?"}
  CC -- Yes --> CD["removeLabWebEngage, getLabRecord<br/>mark IsAdded false<br/>remove package children if package"]

  %% Pagination and notify
  CE(["loadMore"]) --> CF{"totalcount > searchProducts.length?"}
  CF -- Yes --> CG["pageNo + 1<br/>doneTyping"]
  CF -- No --> CH["stop"]

  CI(["requestNotify / requestAddNew"]) --> CJ["POST webapi/request_product/productRequest"]
  CJ --> CK{"response_code == 0?"}
  CK -- Yes --> CL["toastr success"]
  CK -- No --> CM["toastr error"]

  %% Reset
  CN(["resetSearch"]) --> CO["clear searchTxt, ProductList,<br/>searchProducts, tabList, searchType"]
```

Notes on the diagram:

- **Two search endpoints:** product tabs (`medicine`, `household`) use `searchUrl` through `doneTyping`, while lab tests use `labsearch` through `getLabTests`. Doctor and article tabs set a type but make no request here.
- **Cart writes:** `addToCart` only adds to IndexedDB. This component never calls the server cart APIs, so guest and logged-in flows are not split here.
- **Loyalty logic is absent:** this component has no loyalty point calculation, unlike `SearchComponent`. The `LoyaltyPoints` fields used in the cart flow are not computed here.
- **Commented-out code** (the old `setSubProduct`) is left out.
- **Unused fields:** `ProductIndex`, `MRPIndex`, `DiscountPercent`, and others are set but only a few are read in the logic, so they are shown only where they affect flow.