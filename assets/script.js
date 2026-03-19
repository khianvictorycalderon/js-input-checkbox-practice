document.getElementById("sample-single-value").addEventListener("change", () => {
  const singleCheckBox = document.getElementById("sample-single-value");
  alert(`Updated value: ${singleCheckBox.checked ? "Remember" : "Don't Remember"}`);
});

function getCheckedBoxesValue() {
  const checkedBoxes = document.querySelectorAll("input[name='sample-multiple-value']:checked");
  const selected = [];
  checkedBoxes.forEach(item => selected.push(item.value));

  alert(`Selected Boxes: ${selected.join(", ")}`);
}