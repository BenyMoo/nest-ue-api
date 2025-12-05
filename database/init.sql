-- Database Schema for User Engagement System

-- Users Table
CREATE TABLE `users` (
    `id` VARCHAR(36) NOT NULL PRIMARY KEY, -- UUID
    `email` VARCHAR(255) NOT NULL UNIQUE,
    `phone` VARCHAR(20) DEFAULT NULL,
    `password_hash` VARCHAR(255) NOT NULL,
    `nickname` VARCHAR(100) DEFAULT NULL,
    `avatar_url` VARCHAR(500) DEFAULT NULL,
    `current_points` INT DEFAULT 0,
    `membership_level` INT DEFAULT 0 COMMENT '0: Free, 1: VIP, etc.',
    `membership_expire_at` TIMESTAMP NULL DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Email Verification Codes
CREATE TABLE `email_verifications` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `email` VARCHAR(255) NOT NULL,
    `code` VARCHAR(10) NOT NULL,
    `expires_at` TIMESTAMP NOT NULL,
    `is_verified` BOOLEAN DEFAULT FALSE,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX `idx_email_code` (`email`, `code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Check-in Records
CREATE TABLE `check_in_records` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `user_id` VARCHAR(36) NOT NULL,
    `check_in_date` DATE NOT NULL,
    `points_earned` INT DEFAULT 0,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY `uk_user_date` (`user_id`, `check_in_date`),
    FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Point Transactions (History)
CREATE TABLE `point_transactions` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `user_id` VARCHAR(36) NOT NULL,
    `amount` INT NOT NULL COMMENT 'Positive for earning, negative for spending',
    `type` VARCHAR(50) NOT NULL COMMENT 'CHECK_IN, REDEEM, ADMIN_ADJUST',
    `description` VARCHAR(255) DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Membership Tiers Configuration
CREATE TABLE `membership_tiers` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(50) NOT NULL,
    `level` INT NOT NULL UNIQUE,
    `cost_points` INT NOT NULL,
    `duration_days` INT NOT NULL,
    `privileges` JSON DEFAULT NULL COMMENT 'JSON configuration for privileges',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert default membership tiers
INSERT INTO `membership_tiers` (`name`, `level`, `cost_points`, `duration_days`, `privileges`) VALUES
('Free', 0, 0, 0, '{}'),
('VIP', 1, 1000, 30, '{"can_comment": true, "bonus_points_multiplier": 1.2}');
