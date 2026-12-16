import * as users from '../queries/users.js';

export const listUsers = () => users.findAll();
