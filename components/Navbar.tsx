
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';

const navLinks = [
  { id: 'home', href: '/', label: 'Home' },
  { id: 'services', href: '#', label: 'Services' },
  { id: 'track-job', href: '/track-job', label: 'Track Job' },
  { id: 'service-history', href: '/service-history', label: 'Service History' },
  { id: 'faq', href: '/faq', label: 'FAQ' },
  { id: 'contact', href: '#', label: 'Contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [links, setLinks] = useState(navLinks);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const handleOnDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const items = Array.from(links);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    setLinks(items);
  };

  return (
    <nav className="bg-gray-900 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center">
          <Image src="/logo.svg" alt="ONE CLICK HOME Logo" width={50} height={50} />
          <h1 className="text-2xl font-bold ml-2">ONE CLICK HOME</h1>
        </div>
        <div className="hidden md:flex space-x-6 items-center">
          {hasMounted ? (
            <DragDropContext onDragEnd={handleOnDragEnd}>
              <Droppable droppableId="navbar" direction="horizontal">
                {(provided) => (
                  <div {...provided.droppableProps} ref={provided.innerRef} className="flex space-x-6 items-center">
                    {links.map(({ id, href, label }, index) => (
                      <Draggable key={id} draggableId={id} index={index}>
                        {(provided) => (
                          <div {...provided.draggableProps} {...provided.dragHandleProps} ref={provided.innerRef}>
                            <Link href={href} className="text-lg">{label}</Link>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </DragDropContext>
          ) : (
            <div className="flex space-x-6 items-center">
              {links.map(({ id, href, label }) => (
                <Link key={id} href={href} className="text-lg">{label}</Link>
              ))}
            </div>
          )}
          <Link href="/login" className="text-lg">Login</Link>
          <Link href="/register" className="btn-primary">Register</Link>
        </div>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
            </svg>
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden mt-4">
          {links.map(({ id, href, label }) => (
            <Link key={id} href={href} className="block py-2">{label}</Link>
          ))}
          <Link href="/login" className="block py-2">Login</Link>
          <Link href="/register" className="block py-2 mt-2 btn-primary">Register</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
