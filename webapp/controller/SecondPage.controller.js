sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("routingandnavdemo.controller.SecondPage", {
        onInit() {
            var oModel = new sap.ui.model.json.JSONModel(sap.ui.require.toUrl("routingandnavdemo/data/products.json"));
			this.getView().setModel(oModel);
        },
        gotofirstpg :function(){
            
                //const oRouter = this.getOwnerComponent().getRouter();
                //oRouter.navTo("RouteFirstPage");
               this.getOwnerComponent().getTargets().display("FirstPage");
            
        },
        onSelectionChange:function(oEvent){
            var sProductId = oEvent.getSource().getBindingContext().getProperty("productId");
                
                const oRouter = this.getOwnerComponent().getRouter();                
				oRouter.navTo("RouteProductdetail",
					{productId: sProductId});
        }

    });
});