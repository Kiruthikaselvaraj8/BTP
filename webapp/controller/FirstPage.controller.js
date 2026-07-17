sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("routingandnavdemo.controller.FirstPage", {
        onInit() {
        },
        Gotonext :function(){
          // const oRouter = this.getOwnerComponent().getRouter();
			//oRouter.navTo("RouteSecondPage");
           this.getOwnerComponent().getTargets().display("SecondPage");
                  },

        handleNav :function(){
            
            var secondpgId = this.getView().byId("detailPage");
            var oNavContainer = this.getView().byId("navCon");
             oNavContainer.to(secondpgId.getId());
             
                  }         ,
         handleNavprevious :function(){
            
                    var oNavContainer = this.getView().byId("navCon");
                     oNavContainer.back();
                     
                          }   
    });
});