ALTER TABLE `users` ADD COLUMN `completedModules` json DEFAULT ('[]') NOT NULL;
ALTER TABLE `users` ADD COLUMN `certificateGenerated` int DEFAULT 0 NOT NULL;
ALTER TABLE `users` ADD COLUMN `certificateUrl` text;
