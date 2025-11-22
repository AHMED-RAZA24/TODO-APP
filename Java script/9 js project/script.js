document.getElementById('generate-btn').addEventListener('click', function() {
  const number = parseInt(document.getElementById('number').value);
  const limit = parseInt(document.getElementById('limit').value);
  const container = document.getElementById('table-container');

  // Clear previous
  container.innerHTML = '';

  if (isNaN(number) || isNaN(limit) || number < 1 || limit < 1) {
    container.innerHTML = '<p>Please enter positive numbers for both fields.</p>';
    return;
  }

  const table = document.createElement('table');
  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');
  const th1 = document.createElement('th');
  const th2 = document.createElement('th');
  
  th1.textContent = `${number}`;
  th2.textContent = "Result";
  headerRow.append(th1, th2);
  thead.appendChild(headerRow);
  table.appendChild(thead);

  const tbody = document.createElement('tbody');
  for (let i = 1; i <= limit; i++) {
    const tr = document.createElement('tr');
    const td1 = document.createElement('td');
    const td2 = document.createElement('td');
    td1.textContent = `${number} × ${i}`;
    td2.textContent = number * i;
    tr.append(td1, td2);
    tbody.appendChild(tr);
  }
  table.appendChild(tbody);

  container.appendChild(table);
});