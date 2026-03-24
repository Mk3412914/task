CrateTabale('users', function(table) {
    table.increments('id').primary();
    table.string('amount');
    table.string('status');
    table.string('CreatedAt');
    table.string('UpdatedAt');
    table.timestamps();
});
