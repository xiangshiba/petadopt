import { Router } from 'express';
import { supabase } from '../supabaseClient';

const router = Router();

// Submit an adoption application
router.post('/', async (req, res) => {
  try {
    const application = req.body;
    
    const { data, error } = await supabase
      .from('applications')
      .insert([application])
      .select()
      .single();

    if (error) throw error;
    res.status(201).json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get all applications (optional, for admin or user profile)
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('applications')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
