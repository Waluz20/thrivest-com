const ctx = document.getElementById('roiChart').getContext('2d');
const roiChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Account Growth',
      data: [10000, 12000, 15000, 18000, 22000, 25000],
      borderColor: 'rgb(37, 99, 235)',
      backgroundColor: 'rgba(37, 99, 235, 0.2)',
      fill: true,
      tension: 0.4,
    }]
  },
  options: { responsive: true, plugins: { legend: { display: false } } }
});
