import { defineConfig } from '@prisma/config';
import dotenv from 'dotenv';
import path from 'path';

// Load environment variables from the current directory's .env file
dotenv.config({ path: path.join(__dirname, '.env') });

export default defineConfig({
    datasource: {
        url: process.env.DATABASE_URL
    }
});
