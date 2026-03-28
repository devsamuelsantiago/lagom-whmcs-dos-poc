for(let i=0; i<1e6; i++) {
  $('#body').DataTable({data: [Array(100).fill('A'.repeat(100))]});
}