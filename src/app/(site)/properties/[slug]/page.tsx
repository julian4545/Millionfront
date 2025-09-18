"use client"
import React from 'react';
import { useParams } from "next/navigation";
import { Icon } from '@iconify/react';
import { testimonials } from '@/app/api/testimonial';
import Link from 'next/link';
import Image from 'next/image';

export default function Details() {
    const { slug } = useParams();

    return (
        <section className="!pt-44 pb-20 relative" >
          
        </section>
    );
}
