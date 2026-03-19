document.getElementById("sample-single-value").addEventListener("change", () => {
  const singleCheckBox = document.getElementById("sample-single-value");
  alert(`Updated value: ${singleCheckBox.checked ? "Remember" : "Don't Remember"}`);
});

function getCheckedBoxesValue() {
  
}