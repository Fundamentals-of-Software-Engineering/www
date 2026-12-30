---
title: What should software engineers learn in 2027?
description: You’ve got a few hours a week to get better at your job. How much of that time should go to AI tools, and what’s still worth learning the hard way?
publishedAt: 2026-12-30
author: dan-vega
published: false
category: Career development
---

Say you’ve got two hours on Saturday morning. The coffee’s ready, the house is quiet, and you’re finally going to spend some time learning something.

You open the course on distributed systems you started last year. Then you see a demo of a coding agent building an entire application from a single prompt. Half an hour later you’ve got six tabs open and you’re wondering if you should even bother finishing the course.

I’d finish the course. Well, I’d watch the part about timeouts.

Let me explain.

## The part of the demo I want to see

Imagine you’re working on an application for a veterinary clinic. You ask your coding agent to add online appointment booking. It writes the controller, creates a database migration, builds the form, and adds tests. You run the application, book an appointment for your dog, and get a confirmation email. Pretty cool.

Now imagine you get this email from a customer the next morning.

> The page just sat there after I clicked Book, so I tried again. I got two confirmation emails. Do I have two appointments? Which one should I cancel?

What would you do first?

You could paste that question into the agent. It might suggest disabling the button after the first click. That sounds reasonable. It might even fix the problem you’re picturing.

But what if the database saved the appointment and the response never made it back to the browser? What if there’s only one appointment and the email job ran twice?

Those are three different problems. I’d want to know which one we have before I let anything start editing files.

**The first thing I’d learn in 2027 is how to tell whether the software did what I think it did.**

## Figure out where you get stuck

If you and I sat down to work through that support ticket, I could learn a lot about what you should study next just by watching where we slowed down.

- **“I don’t know where to start looking.”** Work on reading code and debugging. Put a breakpoint in the controller and follow one request all the way to the database. Then find out who sends the email.
- **“I understand the code, but I don’t know what happens if the request runs twice.”** Spend some time on transactions, retries, and idempotency. That last word is worth learning. Can a customer safely repeat the same request without booking a second appointment?
- **“I know how I’d fix it, but I’m not sure how to prove it.”** Work on testing. Can you make the first request succeed on the server and fail from the customer’s point of view? Can you make that happen twice in a row on your laptop?
- **“I can reproduce it locally, but I have no idea what happened yesterday.”** Learn how your team runs software. Ask someone to show you how they follow a request through the logs and how they’d connect it to a background job.

Pick the first one that made you pause. That’s a perfectly good syllabus for January.

## Where does AI fit in?

I’d absolutely spend time learning to work with a coding agent. I’d pick one, use it on a project I care about, and get comfortable enough with it that I could tell somebody else where it saves me time and where it costs me time.

Here’s a prompt I’d try on the appointment problem.

> Trace what happens from the moment a customer clicks Book until the confirmation email is sent. Point me to the files and methods involved. Where could a retry create a duplicate? Separate what you can verify in the code from what you’d need to observe at runtime. Don’t change anything yet.

Now you have a map you can check. Open the files. Follow one of the paths yourself. Did the agent find the background job? Did it assume a transaction covered something that happens after the transaction commits?

If you’re early in your career, do the first trace yourself and compare notes with the agent afterward. Getting a little lost in a codebase is how you start to recognize the landmarks.

If you’re leading a team, give a newer developer the keyboard for this part. Talk through how you decide what to look at next. A lot of what experienced engineers call intuition is a collection of mistakes the person sitting next to them hasn’t had a chance to make yet.

## One pull request a week

Here’s how I’d spend those two hours each week in January. Pick one real change each week, even if it’s already been merged. Use the same skill you picked above for all four weeks.

1. **Read it.** Before you open the AI summary, write down what you expect a user to experience and one thing that could go wrong.
2. **Try it.** Run the code. Reproduce the failure you were worried about, or find the line that prevents it.
3. **Compare notes.** Ask an agent to review the change independently. Pick one point where you disagree and settle it with a test, a trace, or a conversation with the author.
4. **Leave something behind.** Add the missing test, improve a confusing log message, or write down how to diagnose the problem. A teammate should be able to use what you learned.

Don’t have a project handy? Nate and I use Spring PetClinic in our [workshop labs](/workshops/qcon-sf-2026#labs). You can also start with [Reading Code](/book#chapter-02) or [Automated Testing](/book#chapter-05).

At the end of the month, go back to the first pull request. What can you explain now that you couldn’t explain four weeks ago?

“I learned about distributed systems” is fine. “I can show you why this customer got two emails, and I wrote a test that catches it” is a pretty good return on four Saturday mornings.

[Let me know where you got stuck](mailto:hello@fundamentalsofswe.com?subject=What%20I%27m%20learning%20in%202027). I’d love to hear what you’re working on.
