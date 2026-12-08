/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
    pgm.createTable('refresh_token' , {
        id:{type:'id'},
        user_id:{type:'integer' , notNull:true , references:'"users"' , onDelete:'CASCADE'},
        hash_token:{type:'varchar(100)' , notNull:true, unique:true},
        family_id:{type:'varchar(40)' , notNull:true},
        expired_at:{type:'timestamp with time zone' , notNull:true },
        revoked_at:{type:'timestamp with time zone'},
    })
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropTable('refresh_token')
};
