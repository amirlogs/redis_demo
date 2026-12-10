# Redis

Redis is a database, specifically an in-memory NoSQL data store.

- Redis stores data as key-value pairs.
- It uses RAM instead of the hard disk to store data, whether we install it on our own server or use a Redis Cloud provider.
- Since it uses RAM, it is very fast when reading and writing data.
- Redis does not automatically guarantee that data will survive a power failure. Without persistence or proper backups, data can be lost if the server shuts down.
- When dealing with Redis, we store and retrieve data using different data types, such as strings, lists, sets, hashes, etc.

## Why Redis is used

- Database (supports persistence)
- Cache
- Context Engine (AI agents)
- Stream Engine
- Message Broker

## Redis Data Types

| Data Type  | What It Stores               | Example                    |
| ---------- | ---------------------------- | -------------------------- |
| String     | Text, numbers, binary data   | `"Amir"`                   |
| List       | Ordered collection of values | `["JavaScript", "Python"]` |
| Set        | Unique, unordered values     | `{"user1", "user2"}`       |
| Hash       | Field-value pairs            | `{name: "Amir", age: 22}`  |
| Sorted Set | Unique values with scores    | Leaderboard rankings       |
| Stream     | Ordered sequence of events   | Application event logs     |

## String

Commands:
- `SET` - Set a key and its value.
- `GET` - Get the value of a key.
- `DEL` - Delete a key.
- `TTL` - Check the remaining time before a key expires.
  - `-1` means the key exists but has no expiration time.
  - `-2` means the key does not exist.
- `EXPIRE` - Set an expiration time for an existing key.
- `SETEX` - Set a key and its expiration time at once.

## List

Commands:
- `LPUSH` or `RPUSH` - Add elements to the left or right of a list.
- `LRANGE` - Display elements within a specified range `[start end]`.
- `LPOP` or `RPOP` - Remove and return an element from the left or right.

## Set

Commands:
- `SADD` - Add elements to a set.
- `SREM` - Remove elements from a set.
- `SMEMBERS` - Get all members of a set.

## Hashing

- A hash stores data as field-value pairs.
- We cannot nest one Redis hash directly inside another hash. We can store references to other keys, though.

Commands:
- `HSET` - Set a field and its value.
- `HGET` - Get the value of a specific field.
- `HGETALL` - Get all fields and values.
- `HDEL` - Delete a field from a hash.
- `HEXISTS` - Check whether a field exists.

## Redis Caching Patterns

| Pattern       | Reads                                                                              | Writes                                                                            |
| ------------- | ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Cache-Aside   | Application checks the cache. If data is missing, it fetches it from the database. | Application writes directly to the database and updates or invalidates the cache. |
| Read-Through  | Cache loads missing data from the database.                                        | Depends on the write strategy.                                                    |
| Write-Through | Cache handles reads.                                                               | Writes go to both cache and database.                                             |
| Write-Behind  | Cache handles reads.                                                               | Writes go to the cache first, then the database asynchronously.                   |
| Write-Around  | Usually reads from cache, and on a miss, reads from the database.                  | Writes go directly to the database, bypassing the cache.                          |

## Caching
