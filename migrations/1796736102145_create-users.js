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
    pgm.createTable('users' , {
        id:{type:'id'},
        name:{type:'varchar(25)' , notNull:true},
        email:{type:'varchar(100)' , notNull:true , unique:true},
        password:{type:'varchar(155)' , notNull:true },
        role:{type:'varchar(20)' , default:'user'},
        register_date:{type:'timestamp with time zone' , default:pgm.func('CURRENT_TIMESTAMP') },

    })
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropTable('users');
};
