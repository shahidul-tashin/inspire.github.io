import { useState } from 'react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-brick mb-4">
        Contact
      </p>
      <h1 className="font-display text-4xl md:text-5xl text-board font-semibold mb-4">
        Book a free seat test.
      </h1>
      <p className="text-ink/70 max-w-2xl mb-12 leading-relaxed">
        Tell us which batch you're interested in and a coordinator will
        call within a day to schedule the diagnostic test.
      </p>

      <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12">
        <div className="border border-ink/15 rounded-sm bg-white/40 p-6 md:p-8">
          {submitted ? (
            <div className="py-16 text-center">
              <div className="font-display text-2xl text-board font-semibold mb-2">
                Request received.
              </div>
              <p className="text-ink/70">
                A coordinator will call you within one working day.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <label className="form-control w-full">
                  <span className="label-text font-mono text-xs uppercase tracking-widest text-ink/60 mb-1">
                    Student's name
                  </span>
                  <input required type="text" placeholder="Full name" className="input input-bordered rounded-sm bg-transparent" />
                </label>
                <label className="form-control w-full">
                  <span className="label-text font-mono text-xs uppercase tracking-widest text-ink/60 mb-1">
                    Phone number
                  </span>
                  <input required type="tel" placeholder="01XXX-XXXXXX" className="input input-bordered rounded-sm bg-transparent" />
                </label>
              </div>

              <label className="form-control w-full">
                <span className="label-text font-mono text-xs uppercase tracking-widest text-ink/60 mb-1">
                  Interested batch
                </span>
                <select required className="select select-bordered rounded-sm bg-transparent" defaultValue="">
                  <option value="" disabled>Choose a batch</option>
                  <option>SSC Science</option>
                  <option>HSC Science</option>
                  <option>Admission — Ka Unit</option>
                  <option>Admission — Gha Unit</option>
                  <option>Medical Admission Prep</option>
                </select>
              </label>

              <label className="form-control w-full">
                <span className="label-text font-mono text-xs uppercase tracking-widest text-ink/60 mb-1">
                  Anything we should know?
                </span>
                <textarea
                  rows={4}
                  placeholder="Current class, target exam year, weak subjects..."
                  className="textarea textarea-bordered rounded-sm bg-transparent"
                />
              </label>

              <button type="submit" className="btn bg-gold hover:bg-gold-soft border-none text-ink font-semibold rounded-sm px-8">
                Request Seat Test
              </button>
            </form>
          )}
        </div>

        <div className="space-y-6">
          <div className="mark-card rounded-sm p-6">
            <div className="font-mono text-xs uppercase tracking-widest text-ink/50 mb-3">
              Center Address
            </div>
            <p className="text-ink/80 leading-relaxed">
              House 14, Road 7, Kafrul, Dhaka<br />
              Opposite Kafrul Girls' School
            </p>
          </div>
          <div className="mark-card rounded-sm p-6">
            <div className="font-mono text-xs uppercase tracking-widest text-ink/50 mb-3">
              Office Hours
            </div>
            <p className="text-ink/80 leading-relaxed">
              Saturday – Thursday, 8:00 am – 8:00 pm<br />
              Friday: closed
            </p>
          </div>
          <div className="mark-card rounded-sm p-6">
            <div className="font-mono text-xs uppercase tracking-widest text-ink/50 mb-3">
              Phone & Email
            </div>
            <p className="text-ink/80 leading-relaxed">
              +880 1XXX-XXXXXX<br />
              hello@prottashaacademy.example
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
