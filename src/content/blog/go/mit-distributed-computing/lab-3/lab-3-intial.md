---
title: "MIT DCC Lab 3, My Understanding"
description: "An initial overview of the requirements of the Raft implementation"
date: 2025-09-11
---

This lab has been broken up into four parts: A through D. Each is rated medium or hard difficulty, meaning 6-12 hours per part.

Part A:
- Leader election
Part B:
- The log
Part C:
- Persistence
Part D:
- Log compaction

Here's my understanding of what every part needs to do:

Part A
---
The first step of Raft consensus is the election of a leader. 

The leader takes in operation requests from clients, tells everyone about them, and then when enough clients have acknowledged the new operation, tells everyone to commit it to their state. 

Clients are simply state machines that forward requests to the leader, and wait for the leader to tell them what they should commit and when.

This assumes there is only one leader, so a mechanism for choosing that one leader is needed. Here's how Raft does it:

All clients have a timer constantly going. This is randomized, usually 200-300ms. Whenever they receive an AppendEntry RPC call (even an empty one, these are heartbeats), they reset that timer.

If their timer goes off (meaning they haven't received a heartbeat from the current leader in a while), they ask their peers to become the new leader. Since the timers are randomized, multiple peers are unlikely to request this at the same time.

If a majority of their peers send back acknowledgements of them as the new leader, they will begin sending out AppendEntry heartbeats to establish and maintain their authority. As long as they keep sending heartbeats faster than the 200-300ms timers, nobody else will try to become a leader.

If for some reason the current leader crashes, eventually some client's randomized timer will go off and they will request to become the new leader. The process continues.
