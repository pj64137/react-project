import React from 'react'
import Card from './Card'

export default function CardSection() {
  return (
    <section className="bg-gray-100 py-12">

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">

        <Card
          icon="🚀"
          title="Fast Delivery"
          description="We deliver products very quickly and safely."
        />

        <Card
          icon="💰"
          title="Affordable Price"
          description="Best quality products at low cost."
        />

        <Card
          icon="🛡️"
          title="Secure Service"
          description="Your data and orders are fully secure."
        />

      </div>

    </section>
  )
}
