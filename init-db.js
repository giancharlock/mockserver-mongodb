['einv_core_it', 'einv_core_pl', 'einv_core_fr'].forEach(function(dbName) {
    var dbInstance = db.getSiblingDB(dbName);
    dbInstance.createCollection('startup_log');
    dbInstance.startup_log.insert({ event: 'Database initialized', date: new Date() });
    print("Inizializzato DB: " + dbName);
});

print("Database einv_core (IT, PL, FR) creati con successo!");