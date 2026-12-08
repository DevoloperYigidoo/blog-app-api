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
    pgm.createTable('posts' , {
        id:{type:'id'},
        user_id:{type:'integer',notNull:true,references:'"users"',onDelete:'CASCADE'},
        title:{type:'varchar(20)' , notNull:true},
        description:{type:'varchar(255)'},
        created_at:{type:'timestamp with time zone' , default:pgm.func('CURRENT_TIMESTAMP')},
        updated_at:{type:'timestamp with time zone'},
    })
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropTable('posts');
};
