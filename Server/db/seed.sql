USE workpro;

-- Insert users
INSERT INTO users (name, email, password, role) VALUES
('Alice Admin', 'admin@workpro.com', '$2b$10$e0MYzXyjpJS7Pd0RVvHwHeFxEyiFwR.CrQYH6yRKO9y0J1bQGHbSa', 'admin'), -- password: admin123
('Harry HR', 'hr@workpro.com', '$2b$10$e0MYzXyjpJS7Pd0RVvHwHeFxEyiFwR.CrQYH6yRKO9y0J1bQGHbSa', 'hr'),       -- password: hr123
('Eve Employee', 'eve@workpro.com', '$2b$10$e0MYzXyjpJS7Pd0RVvHwHeFxEyiFwR.CrQYH6yRKO9y0J1bQGHbSa', 'employee'); -- password: eve123

-- Insert attendance
INSERT INTO attendance (user_id, date, status) VALUES
(3, CURDATE(), 'Present'),
(3, CURDATE() - INTERVAL 1 DAY, 'Absent'),
(3, CURDATE() - INTERVAL 2 DAY, 'Leave');

-- Insert salary
INSERT INTO salary (user_id, amount, month, year) VALUES
(3, 50000.00, 'July', 2025),
(3, 50000.00, 'June', 2025);

-- Insert tasks
INSERT INTO tasks (user_id, title, description, status, deadline) VALUES
(3, 'Complete report', 'Submit monthly report to HR', 'In Progress', CURDATE() + INTERVAL 2 DAY),
(3, 'Training Session', 'Attend communication skills training', 'Pending', CURDATE() + INTERVAL 5 DAY);
