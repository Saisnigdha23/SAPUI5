sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"

], (Controller,MessageToast) => {
    "use strict";

    return Controller.extend("odata.controller.Form", {


        onInit() {
                 const oRouter = this.getOwnerComponent().getRouter();
                 oRouter.getRoute("FormRoute").attachPatternMatched(this.onObjectMatched, this);
            
        },
        onObjectMatched : function(oEvent){
        var sArguments = oEvent.getParameter("arguments");
        var sPath= window.decodeURIComponent(sArguments.sPath);
        this.byId("SimpleForm").bindElement({
	 			path: sPath,
	 	 	  })
            },

            

        onSave:function(){
            var oModel = this.getOwnerComponent().getModel();
            var id = parseInt(this.byId("id").getValue());
            var name = this.byId("name").getValue();
            var desc = this.byId("desc").getValue();
            var oReleaseDate = this.byId("release").getDateValue();
            var oDiscDate = this.byId("disc").getDateValue();
            var rating = parseInt(this.byId("rating").getValue());
            var price = this.byId("price").getValue();

            var PayLoad={
                "ID": id,
                "Name": name,
                "Description": desc,
                "ReleaseDate": oReleaseDate,
                "DiscontinuedDate": oDiscDate,
                "Rating": rating,
                "Price": price
            };

            oModel.create("/Products", PayLoad, {
                success:function(odata){
                    MessageToast.show("Product Created Successfully");

                    var oRouter=this.getOwnerComponent().getRouter();
                    oRouter.navTo("RouteoDataView");

                }.bind(this),
                
                error:function(){
                  MessageToast.show("Error");
                }

            });
        }
        


    });
});