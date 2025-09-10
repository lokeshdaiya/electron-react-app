"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IPC_CHANNELS = void 0;
// IPC Channel definitions
exports.IPC_CHANNELS = {
    DATABASE: {
        GET_USERS: 'database:get-users',
        CREATE_USER: 'database:create-user',
        UPDATE_USER: 'database:update-user',
        DELETE_USER: 'database:delete-user',
    },
    WINDOW: {
        MINIMIZE: 'window:minimize',
        MAXIMIZE: 'window:maximize',
        CLOSE: 'window:close',
    },
};
