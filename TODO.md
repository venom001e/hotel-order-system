# Database Migration to PostgreSQL

## Steps to Complete
- [x] Update prisma/schema.prisma: Change provider to "postgresql" and URL to env("DATABASE_URL")
- [x] Create .env file with the provided DATABASE_URL for Prisma Accelerate
- [x] Run `npx prisma generate` to regenerate the Prisma client
- [x] Run `npx prisma db push` to apply the schema to the new database (note: existing SQLite data will not migrate)
- [x] Test the application to ensure it connects to the new database
