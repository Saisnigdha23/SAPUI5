sap.ui.define([], () => {
	"use strict";

	return {
		
		checkSalary: function(value){
            return parseFloat(value).toFixed(3);
        }
	};
});