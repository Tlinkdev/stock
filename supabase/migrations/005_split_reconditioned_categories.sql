-- Split the former generic Reconditionné category into the two stock families.
update public.products
set category = 'SEWAN reconditionné'
where category = 'Reconditionné';
