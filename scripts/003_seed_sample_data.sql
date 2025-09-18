-- Insert sample data for demonstration (this will only work after user registration)
-- This script should be run manually or after a user has been created

-- Sample income records (replace with actual user_id after registration)
-- insert into public.income_records (user_id, amount, description, category, date)
-- values 
--   ('USER_ID_HERE', 50000.00, 'Продажа услуг консультирования', 'Услуги', '2024-01-15'),
--   ('USER_ID_HERE', 25000.00, 'Продажа товаров', 'Товары', '2024-01-20'),
--   ('USER_ID_HERE', 35430.00, 'Месячная выручка', 'Основная деятельность', '2024-01-31');

-- Sample expenses
-- insert into public.expenses (user_id, amount, description, category, date)
-- values 
--   ('USER_ID_HERE', 5000.00, 'Аренда офиса', 'Операционные расходы', '2024-01-01'),
--   ('USER_ID_HERE', 3000.00, 'Реклама в соцсетях', 'Маркетинг', '2024-01-10'),
--   ('USER_ID_HERE', 2417.00, 'Налоги', 'Налоги', '2024-01-31');

-- Sample business goal
-- insert into public.business_goals (user_id, title, target_amount, current_amount, target_date)
-- values 
--   ('USER_ID_HERE', 'Месячная цель по доходам', 100000.00, 85430.00, '2024-01-31');

-- Note: Replace 'USER_ID_HERE' with actual user UUID after registration
-- You can get the user ID from the auth.users table or from the application
