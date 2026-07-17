sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("routingandnavdemo.controller.Productdetail", {
        onInit() {
         
            const oRouter = this.getOwnerComponent().getRouter();
			oRouter.getRoute("RouteProductdetail").attachPatternMatched(this._onRouteMatched, this);
        },
        
        gotosecondpg :function(){
            const oRouter = this.getOwnerComponent().getRouter();
			oRouter.navTo("RouteSecondPage");
        },
        _onRouteMatched:function(oEvent){
            var sProductId = oEvent.getParameter("arguments").productId;
                //this.getView().bindElement("/productId/" + sProductId);
                var oModel = new sap.ui.model.json.JSONModel(sap.ui.require.toUrl("routingandnavdemo/data/products.json"));
                 this.getView().setModel(oModel);
                 this.getView().bindElement("/products/"+sProductId);
    
        }

    });
});