(function ($) {
	const $select   = $( "#rawa_usal_disable" );
	const $tableRow = $( "#rawa_usal_custom" ).closest( "tr" );

	function updateVisibility() {
		const value = $select.val();
		$tableRow.toggle( value === "custom" );
	}

	updateVisibility();
	$select.on( "change", updateVisibility );
	$( document ).on( "ajaxStop widget-added widget-updated", updateVisibility );
})( jQuery );
