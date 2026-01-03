
-- Insert some sample leave requests
INSERT INTO public.leave_requests (user_id, start_date, end_date, leave_type, reason, status)
SELECT 
    id as user_id, 
    CURRENT_DATE + INTERVAL '5 days', 
    CURRENT_DATE + INTERVAL '7 days', 
    'Paid Leave', 
    'Family Vacation', 
    'Pending'
FROM public.profiles
LIMIT 1;

INSERT INTO public.leave_requests (user_id, start_date, end_date, leave_type, reason, status)
SELECT 
    id as user_id, 
    CURRENT_DATE - INTERVAL '10 days', 
    CURRENT_DATE - INTERVAL '9 days', 
    'Sick Leave', 
    'Flu', 
    'Approved'
FROM public.profiles
LIMIT 1;

-- Insert some sample payroll data
INSERT INTO public.payroll (user_id, month, year, amount, status)
SELECT id, 'December', 2023, 4500.00, 'Processed' FROM public.profiles;

INSERT INTO public.payroll (user_id, month, year, amount, status)
SELECT id, 'November', 2023, 4500.00, 'Processed' FROM public.profiles;
