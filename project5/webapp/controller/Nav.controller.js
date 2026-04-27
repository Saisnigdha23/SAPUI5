sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], (Controller,Filter,FilterOperator) => {
    "use strict";

    return Controller.extend("project5.controller.Nav", {


        onInit() {

            this.searchCity = "";
            this.searchDept = "";
            
            var oRouter = this.getOwnerComponent().getRouter();

            oRouter.getRoute("AppliancesEditDetail").attachPatternMatched(this._onObjectMatched, this);


            var oData = {

                Employees: [

                    { ID: "1", Name: "Sai", City: "Delhi", Department: "A" },
                    { ID: "2", Name: "Subhashree", City: "Delhi", Department: "B" },
                    { ID: "3", Name: "Suvendu", City: "Goa", Department: "B"},
                    { ID: "4", Name: "Debasis", City: "Mumbai", Department: "B"},
                    { ID: "5", Name: "Siddharth", City: "Delhi", Department: "B" },
                    { ID: "6", Name: "Ashish", City: "Mumbai", Department: "B" },
                    { ID: "7", Name: "Rudra", City: "Mumbai", Department: "A" },
                    { ID: "8", Name: "Nithin", City: "Goa", Department: "A" },
                    { ID: "9", Name: "Nupur", City: "Goa", Department: "B" },
                    { ID: "10", Name: "Shouban", City: "Mumbai", Department: "A" }
            ]
    };

        var oModel = new sap.ui.model.json.JSONModel(oData);
        this.getView().setModel(oModel);

        },


        _onObjectMatched: function (oEvent) {

            var sPath = decodeURIComponent(oEvent.getParameter("arguments").sPath);

            this.getView().bindElement({
                path: sPath,
                model: "EmployeeModel"
            });
        },


        onSearch: function(oEvent) {

            // var oTable = this.getView().byId("customerTable");
            // var sFilter = [];
            // var oBinding = oTable.getBinding("items");
            // var onSearchData = oEvent.getParameter("query")

            // if (onSearchData) {
            //     sFilter.push(new Filter("City", FilterOperator.EQ, onSearchData));
            // }

            // var oVizFrame = this.getView().byId("donutChart");
            // var oDataset = oVizFrame.getDataset();
            // var oBinding = oDataset.getBinding("data");

            // oBinding.filter(sFilter);

            this.searchCity = oEvent.getParameter("query");
            this.applyFilters(); 
        },


        onGoogle: function(oEvent){
           this.searchDept = oEvent.getParameter("query"); 
           this.applyFilters();
        },



        applyFilters: function() {

        var aFilters = [];

         if (this.searchCity) {
         aFilters.push(new Filter("City", FilterOperator.EQ, this.searchCity));
         }

        if (this.searchDept) {
        aFilters.push(new Filter("Department", FilterOperator.EQ, this.searchDept));
        }

        var oTable = this.getView().byId("customerTable");
        var oTableBinding = oTable.getBinding("items");
        oTableBinding.filter(aFilters);


        var oVizFrame = this.getView().byId("donutChart");
        var oDataset = oVizFrame.getDataset();
        var oChartBinding = oDataset.getBinding("data");
        oChartBinding.filter(aFilters);
        }


    });
});