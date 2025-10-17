
jQuery.sap.declare("apps.dflc.customerregistration.YY1_CSTREX_DFLC.Component");
// use the load function for getting the optimized preload file if present
sap.ui.component.load({
	name: "apps.dflc.customerregistration",
	// Use the below URL to run the extended application when SAP-delivered application is deployed on SAPUI5 ABAP Repository
	url: "/sap/bc/ui5_ui5/sap/YY1_CSTRJS_DFLC" // we use a URL relative to our own component
		// extension application is deployed with customer namespace
});
this.apps.dflc.customerregistration.Component.extend("apps.dflc.customerregistration.YY1_CSTREX_DFLC.Component", {
	metadata: {
		manifest: "json"
		// version: "1.0",
		// config: {},
		// customizing: {
		// 	"sap.ui.viewExtensions": {
		// 		"apps.dflc.customerregistration.view.Worklist": {
		// 			"ExtWorklistTable": {
		// 				"className": "sap.ui.core.Fragment",
		// 				"fragmentName": "apps.dflc.customerregistration.YY1_CSTREX_DFLC.view.Worklist_ExtWorklistTableCustom",
		// 				"type": "XML"
		// 			}
		// 		}
		// 	}
		// }
	}
});