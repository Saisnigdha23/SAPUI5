/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["odata/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
