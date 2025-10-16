INSERT INTO event_categories (name) VALUES ('Health'), ('Education'), ('Community'), ('Environment');

INSERT INTO events (category_id, title, description, date, venue, latitude, longitude, status) VALUES
(1,'Run for Hope','Charity 5K run for cancer support','2025-10-20 09:00:00','City Park',-33.870000,151.210000,'Active'),
(2,'Books for All','Fundraiser for school libraries','2025-11-02 10:00:00','Town Hall',-33.868820,151.209290,'Active'),
(3,'Food Drive','Community food distribution','2025-09-01 08:00:00','Community Center',-33.86,151.20,'Past');

-- 10+ registrations across events, with varied timestamps
INSERT INTO registrations (event_id, full_name, email, phone, num_tickets, date_registered) VALUES
(1,'Alex Kim','alex@example.com','+6100000001',2,'2025-10-01 10:00:00'),
(1,'Brooke Tan','brooke@example.com','+6100000002',1,'2025-10-02 15:22:00'),
(1,'Chris Wu','chris@example.com','+6100000003',3,'2025-10-05 09:11:00'),
(2,'Dev Patel','dev@example.com','+6100000004',2,'2025-10-03 12:34:00'),
(2,'Elena Rossi','elena@example.com','+6100000005',4,'2025-10-04 11:20:00'),
(2,'Farah Ali','farah@example.com','+6100000006',1,'2025-10-07 18:00:00'),
(3,'Gabe Lee','gabe@example.com','+6100000007',1,'2025-08-20 09:05:00'),
(1,'Hannah Zhou','hannah@example.com','+6100000008',2,'2025-10-08 17:45:00'),
(1,'Ivan Silva','ivan@example.com','+6100000009',1,'2025-10-09 08:30:00'),
(2,'Jade Singh','jade@example.com','+6100000010',2,'2025-10-10 16:15:00');