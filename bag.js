bag = JSON.parse(localStorage.getItem('bag')) || [];
let bagItems=[];
onLoad();
function onLoad(){
    
    displayItemsObject();
    displayFunctionOnSummeryPage();
    displayBagItemFinalPrice();
}

function displayBagItemFinalPrice(){

  let totalItem=bagItems.length;
  let totalMrp=0;
  let totalDiscount=0;
  let finalPayment=0;

  bagItems.forEach(item=>{
    totalMrp += item.original_price;
    totalDiscount+=item.original_price-item.current_price;
  });

  finalPayment=totalMrp-totalDiscount+99;




  let bagSummeryPrice=document.querySelector('.bag-summary');
  bagSummeryPrice.innerHTML=`<div class="bag-details-container">
            <div class="price-header">PRICE DETAILS (${totalItem} Items) </div>
            <div class="price-item">
              <span class="price-item-tag">Total MRP</span>
              <span class="price-item-value">Rs${totalMrp}</span>
            </div>
            <div class="price-item">
              <span class="price-item-tag">Discount on MRP</span>
              <span class="price-item-value priceDetail-base-discount">-Rs${totalDiscount}</span>
            </div>
            <div class="price-item">
              <span class="price-item-tag">Convenience Fee</span>
              <span class="price-item-value">Rs 99</span>
            </div>
            <hr>
            <div class="price-footer">
              <span class="price-item-tag">Total Amount</span>
              <span class="price-item-value">Rs ${finalPayment}</span>
            </div>
          </div>
          <button class="btn-place-order">
            <div class="css-xjhrni">PLACE ORDER</div>
          </button>`

}



function displayItemsObject(){
    console.log(bag); 
    bagItems=bag.map(item=>{
        for(let i=0;i<items.length;i++){
            if(item==items[i].id){
                return items[i];
            }
        }
    });
    console.log(bagItems);
}


function removeFromBag(itemId){
  bag=bag.filter(bagItemId=>bagItemId!=itemId);
  localStorage.setItem('bag',JSON.stringify(bag));
  displayItemsObject();
  displayBagItemCount();
  displayFunctionOnSummeryPage();
  displayBagItemFinalPrice();
  
};

function displayFunctionOnSummeryPage(){
    let bagItemsContainer=document.querySelector('.bag-items-container');
    let innerHTML='';
    bagItems.forEach(item=>{
        innerHTML+=`<div class="bag-item-container">
                        <div class="item-left-part">
                          <img class="bag-item-img" src="${item.image}">
                        </div>
                        <div class="item-right-part">
                          <div class="company">${item.company}</div>
                          <div class="item-name">${item.item_name}</div>
                          <div class="price-container">
                            <span class="current-price">${item.current_price}</span>
                            <span class="original-price">${item.original_price}</span>
                            <span class="discount-percentage">(${item.discount_percentage}% OFF)</span>
                          </div>
                          <div class="return-period">
                            <span class="return-period-days">${item.return_period} days</span> return available
                          </div>
                          <div class="delivery-details">
                            Delivery by
                            <span class="delivery-details-days">${item.delivery_date}</span>
                          </div>
                        </div>

                        <div class="remove-from-cart" onclick='removeFromBag(${item.id})' >X</div>
                    </div>`;
});
bagItemsContainer.innerHTML=innerHTML;     
    
};