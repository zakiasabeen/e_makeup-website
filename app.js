    // ==== Data ====
   var makeupProduct = {
     Maybelline: {
         Lipstick: {
            img: "./images/lipstick.jpg",
            productName: "Lipstick",
            shade: "Red",
            price: "$10",
        },
        Mascara: {
            img: "./images/maskara.jpg",
            productName: "mascara",
            shade: "blue",
            price: "$20",


        }
    },
    LOreal: {
        Foundation: {
            img: "./images/foundation.jpg",
            productName: "Foundation",
            shade: "Beige",
            price: "$15",
        }
    },
    Revlon: {
        nailsPolish: {
            img: "./images/nail polish.jpg",
            productName: "nail polish",
            shade: "red",
            price: "$12",
        },
        Fragrence: {
            img: "./images/perfume.jpg",
            productName: "perfume",
            shade: "mist",
            price: "$8",
        }
    },
    MAC: {
        EyeShadow: {
            img: "./images/eyeshadow.jpg",
            productName: "Eyeshadow",
            shade: "Gold",
            price: "$20",
        }
    },
    NARS: {
        Blush: {
            img: "./images/blush.jpg",
            productName: "Blush",
            shade: "Pink",
            price: "$18",
        }
    },


 }
 
    // ==== Elements ====
    var company = document.querySelector('#company');
    var product = document.querySelector('#product');
    var main = document.querySelector('#main');
    var submitBtn = document.querySelector('#submitBtn');

    // ==== Fill company dropdown ====
    for (var brand in makeupProduct) {
      company.innerHTML += `<option value="${brand}">${brand}</option>`;
    }

    // ==== Company change ====
    company.onchange = function() {
      product.innerHTML = `<option value="">Select product</option>`;
      product.disabled = true;
      main.innerHTML = "";

      if (!company.value) return;

      for (var place in makeupProduct[company.value]) {
        product.innerHTML += `<option value="${place}">${place}</option>`;
      }
      product.disabled = false;
    }

    // ==== Submit button click ====
    submitBtn.onclick = function() {
      main.innerHTML = ""; // clear old product

      var selectedCompany = company.value;
      var selectedProduct = product.value;

      if (!selectedCompany || !selectedProduct) {
        alert("Please select company and product first!");
        return;
      }

      var obj = makeupProduct[selectedCompany][selectedProduct];

      // Show selected product
      main.innerHTML = `
        <div class="card" style="width: 18rem;">
          <img src="${obj.img}" class="card-img-top" alt="make-up product">
          <div class="card-body">
            <h5 class="card-title">${obj.productName}</h5>
            <p class="card-text">Shade: ${obj.shade}</p>
            <a href="#" class="btn btn-primary">${obj.price}</a>
          </div>
        </div>
      `;

      // ==== Clear dropdowns after submit ====
      company.value = "";
      product.innerHTML = `<option value="">Select Country</option>`;
      product.disabled = true;
      
           document.getElementById("banner").style.display = "none";
        main.style.display = "flex";
    };
