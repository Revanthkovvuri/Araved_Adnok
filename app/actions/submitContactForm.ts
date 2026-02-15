'use server';

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function submitContactForm(formData: FormData) {
  const name = formData.get('name')?.toString().trim();
  const email = formData.get('email')?.toString().trim();
  const message = formData.get('message')?.toString().trim();

  // Basic validation
  if (!name || !email || !message) {
    return { success: false, error: 'All fields are required.' };
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { success: false, error: 'Invalid email format.' };
  }

  try {
    await prisma.contactSubmission.create({
      data: {
        name,
        email,
        message,
      },
    });

    return { success: true };
  } catch (error) {
    console.error('Error saving contact submission:', error);
    return {
      success: false,
      error: 'Something went wrong. Please try again later.',
    };
  }
}

