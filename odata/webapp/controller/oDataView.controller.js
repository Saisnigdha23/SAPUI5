sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "../model/formatter",
    "sap/ui/model/Filter",
	"sap/ui/model/FilterOperator"
], (Controller,formatter,Filter,FilterOperator) => {
    "use strict";

    return Controller.extend("odata.controller.oDataView", {

        formatter:formatter,

        onInit() {

            
        },
        
        onSearch:function(oEvent){

            var oTable=this.getView().byId("productTable");
            var sFilter=[];
            var oBinding= oTable.getBinding("items");
            var oSearchData= oEvent.getParameter("query");
            if(oSearchData){
              sFilter.push(new Filter("Name", FilterOperator.EQ, oSearchData));
            }
            oBinding.filter(sFilter);
        },
        

        onRefresh: function () {
        var oTable = this.getView().byId("productTable");
        oTable.getBinding("items").refresh();

        },



        onNav: function(){
            var oRouter=this.getOwnerComponent().getRouter();
            oRouter.navTo("FormRoute")
        },     


        onRowClick:function(oEvent){
            console.log(oEvent)
            var oItem=oEvent.getParameter("listItem");
            var oContext = oItem.getBindingContext();
            var sPath = oContext.getPath();

            var oRouter=this.getOwnerComponent().getRouter();
            oRouter.navTo("FormRoute",{
                     sPath:window.encodeURIComponent(sPath)
            })
           

        }



    });
});