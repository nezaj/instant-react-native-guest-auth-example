# Bug Report: Guest Auth Persistence in React Native

I've got user who filed a bug report

## Bug Report

> Hey there!
>
> Instant has been an absolute treat to use so far. I've been able to get my offline-first app working with little to no friction.
>
> My app is built in React Native and there is one piece of functionality that would be super useful to me. I want to support guests being able to use the app for multiple sessions, and then upgrade to a full user when they want to.
> Looking at the docs, I found that guest auth might work great here, but after implementing, I noticed that the guest user does not persist between app sessions, meaning that all guest data is lost when the app is closed.
>
> My other option seems to be creating a guest_user namespace that essentially mirrors the $user namespace and makes use of local ids for linking with resources. Going this route would mean that I would need to re-implement the data-porting functionality for when a user upgrades to an actual account.
> Before I go and implement the latter option, I'm wondering if there is something that I'm missing here? Being able to provide some sort of deterministic seed to db.auth.signInAsGuest() to get it to persist between sessions would be pretty nice for this sort of use case.

## Task

I'm surprised because I believe using guest auth should preserve the auth state across app sessions. Can you create me a minimal app for me to test guest auth and see if the auth persists? This way I can share this repo with the user so they can see themselves how it works.

## Documentation Reference

- [Guest Auth Docs](https://www.instantdb.com/docs/auth/guest-auth.md)
