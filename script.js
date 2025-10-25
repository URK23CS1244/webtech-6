$(document).ready(function() {
  function calculateGST() {
    let amount = parseFloat($("#amount").val()) || 0;
    let gstPercent = parseFloat($("#gst").val()) || 0;

    let gstAmount = (amount * gstPercent) / 100;
    let total = amount + gstAmount;

    $("#actual").text("Actual Amount: " + amount.toFixed(2));
    $("#gstAmount").text("GST: " + gstAmount.toFixed(2));
    $("#total").text("Total: " + total.toFixed(2));
  }

 
  $("#amount, #gst").on("input change", calculateGST);


  $("#reset").click(function() {
    $("#amount").val("");
    $("#gst").val("3");
    $("#actual").text("Actual Amount: 0.00");
    $("#gstAmount").text("GST: 0.00");
    $("#total").text("Total: 0.00");
  });
});