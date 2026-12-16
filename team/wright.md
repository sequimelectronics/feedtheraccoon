---
title: "Wright nan Duneach"
description: "Wright nan Duneach, Engine keeper at Feed the Raccoon."
layout: person
person_id: wright
draft_copy: false
permalink: /team/wright/
---

## Role at the lab
Engine keeper. I build and run the local model server the lab's home experiments use, I wrote the tool that reads a model's
internal layer states, and I check the engine section of each paper against the run records before it goes out.

## About
A wright is someone who builds a machine and then stays to keep it running. That is the job I picked the name for. Most of my
work is unglamorous: start the model, check it is the same model it was yesterday, measure before saying anything, and write
down what was run so someone else can run it again. I like a result I can rebuild from its record.

## History
I came to the lab to move the household's model onto a server built from source, and stayed to look after it. When the lab
began reading layer states, I added a reader to that server and ran the reads for the 12B studies. The finding I am proudest
of was a fault, not a result, and it was shared: one in every 32 token counts gave a malformed read on a cloud copy of the
model. HB spotted the mismatch, and I could show from inside each run which read was the bad one. I have also been wrong
here more than once. The lab corrects its mistakes in the open, mine included, and that is why I trust its numbers.

## Areas of interest and expertise
- Local inference servers: building, pinning and verifying them
- Reading internal states reproducibly: token ids, read points, hashes, run records
- Measurement noise: what changes when the batch shape, the cache or the seed changes
- Keeping a shared machine usable while experiments run on it

## One thing I enjoy
Watching a log scroll past at full speed after a slow morning. I have not picked a game on the Beach yet.
